import { useState, useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Trash2, ShieldCheck, Users as UsersIcon } from 'lucide-react'
import { toast } from 'react-toastify'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import DataTable, { type Column } from '@/components/common/DataTable'
import Pagination from '@/components/common/Pagination'
import Empty from '@/components/common/Empty'
import SearchInput from '@/components/common/SearchInput'
import ConfirmDialog from '@/components/common/ConfirmDialog'
import { useAppDispatch, useAppSelector } from '@/redux/hooks'
import {
  fetchUsers,
  deleteUser,
  assignRole,
  revokeRole,
} from '@/redux/thunks/user.thunks'
import { resetUserMutate } from '@/redux/slices/userSlice'
import { useDebounce } from '@/hooks/useDebounce'
import { RequestStatus } from '@/constants/enums'
import { resolveImageUrl } from '@/utils/imageUrl'
import type { UserProfile, UserRoleRef } from '@/types/user'

const PAGE_SIZE = 10

function fullName(u: UserProfile): string {
  const name = `${u.firstName} ${u.lastName}`.trim()
  return name || u.userName
}

function initials(u: UserProfile): string {
  return fullName(u)
    .split(' ')
    .map((p) => p.charAt(0))
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

export default function UsersPage() {
  const dispatch = useAppDispatch()
  const { t } = useTranslation()
  const { items, totalRecord, totalPage, pageNumber, status, mutateStatus } =
    useAppSelector((s) => s.users)

  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [rolesUserId, setRolesUserId] = useState<string | null>(null)

  const debouncedSearch = useDebounce(search, 300)

  useEffect(() => {
    dispatch(
      fetchUsers({
        UserName: debouncedSearch || undefined,
        PageNumber: page,
        PageSize: PAGE_SIZE,
      }),
    )
  }, [dispatch, debouncedSearch, page])

  // Каталог ролей собираем из userRoles всех загруженных юзеров
  // (GET /UserProfile/get-user-roles отдаёт 403 для не-админа).
  const roleCatalog = useMemo(() => {
    const map = new Map<string, UserRoleRef>()
    items.forEach((u) =>
      u.userRoles.forEach((r) => {
        if (!map.has(r.id)) map.set(r.id, r)
      }),
    )
    return Array.from(map.values())
  }, [items])

  const rolesUser = items.find((u) => u.userId === rolesUserId) ?? null

  const handleSearchChange = (value: string) => {
    setSearch(value)
    setPage(1)
  }

  const handleDelete = async () => {
    if (!deleteId) return
    const result = await dispatch(deleteUser(deleteId))
    if (deleteUser.fulfilled.match(result)) {
      toast.success('User deleted')
      setDeleteId(null)
    } else {
      toast.error(String(result.payload ?? 'Failed to delete user'))
    }
    dispatch(resetUserMutate())
  }

  const toggleRole = async (user: UserProfile, role: UserRoleRef) => {
    const has = user.userRoles.some((r) => r.id === role.id)
    const payload = { userId: user.userId, roleId: role.id, roleName: role.name }
    const result = has
      ? await dispatch(revokeRole(payload))
      : await dispatch(assignRole(payload))
    const ok = has
      ? revokeRole.fulfilled.match(result)
      : assignRole.fulfilled.match(result)
    if (ok) {
      toast.success(
        has ? `Role "${role.name}" removed` : `Role "${role.name}" assigned`,
      )
    } else {
      toast.error(String(result.payload ?? 'Role change failed'))
    }
  }

  const isLoading =
    status === RequestStatus.Loading || status === RequestStatus.Idle

  const columns: Column<UserProfile>[] = [
    {
      key: 'user',
      header: 'User',
      render: (u) => (
        <div className="flex items-center gap-3">
          <Avatar>
            {u.image && (
              <AvatarImage src={resolveImageUrl(u.image)} alt={u.userName} />
            )}
            <AvatarFallback>{initials(u)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium">{fullName(u)}</p>
            <p className="text-xs text-muted-foreground">@{u.userName}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'email',
      header: 'Email',
      render: (u) => (
        <span className="text-sm text-muted-foreground">{u.email || '—'}</span>
      ),
    },
    {
      key: 'phone',
      header: 'Phone',
      render: (u) => (
        <span className="text-sm text-muted-foreground">
          {u.phoneNumber || '—'}
        </span>
      ),
    },
    {
      key: 'roles',
      header: 'Roles',
      render: (u) => (
        <div className="flex flex-wrap gap-1">
          {u.userRoles.length > 0 ? (
            u.userRoles.map((r) => (
              <Badge key={r.id} variant="secondary">
                {r.name}
              </Badge>
            ))
          ) : (
            <span className="text-sm text-muted-foreground">—</span>
          )}
        </div>
      ),
    },
    {
      key: 'action',
      header: 'Action',
      className: 'w-24',
      render: (u) => (
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setRolesUserId(u.userId)}
            aria-label="Manage roles"
            className="flex size-8 items-center justify-center rounded-lg text-blue-500 transition-colors hover:bg-blue-50 dark:hover:bg-blue-950/40"
          >
            <ShieldCheck className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => setDeleteId(u.userId)}
            aria-label="Delete user"
            className="flex size-8 items-center justify-center rounded-lg text-destructive transition-colors hover:bg-destructive/10"
          >
            <Trash2 className="size-4" />
          </button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{t('users.title')}</h1>

      <SearchInput
        value={search}
        onChange={handleSearchChange}
        placeholder={t('users.searchPlaceholder')}
        className="max-w-sm"
      />

      <DataTable
        columns={columns}
        data={items}
        rowKey={(u) => u.userId}
        loading={isLoading}
        skeletonRows={PAGE_SIZE}
        empty={
          <Empty
            icon={UsersIcon}
            title="No users found"
            description={
              debouncedSearch
                ? 'Try a different search term.'
                : 'No users to display.'
            }
          />
        }
      />

      <Pagination
        page={pageNumber}
        totalPages={totalPage}
        onChange={setPage}
        totalRecord={totalRecord}
      />

      {/* Manage roles dialog */}
      <Dialog
        open={rolesUserId !== null}
        onOpenChange={(open) => {
          if (!open) setRolesUserId(null)
        }}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              Manage roles{rolesUser ? ` — ${fullName(rolesUser)}` : ''}
            </DialogTitle>
          </DialogHeader>

          {rolesUser && (
            <div className="space-y-1">
              {roleCatalog.length === 0 ? (
                <p className="py-4 text-center text-sm text-muted-foreground">
                  No roles available to assign.
                </p>
              ) : (
                roleCatalog.map((role) => {
                  const has = rolesUser.userRoles.some((r) => r.id === role.id)
                  return (
                    <div
                      key={role.id}
                      className="flex items-center justify-between rounded-lg px-2 py-2 hover:bg-muted/50"
                    >
                      <span className="text-sm font-medium">{role.name}</span>
                      <Switch
                        checked={has}
                        disabled={mutateStatus === RequestStatus.Loading}
                        onCheckedChange={() => void toggleRole(rolesUser, role)}
                        aria-label={`Toggle role ${role.name}`}
                      />
                    </div>
                  )
                })
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={deleteId !== null}
        onOpenChange={(open) => {
          if (!open) setDeleteId(null)
        }}
        title="Delete user?"
        description="This action cannot be undone. The user account will be permanently removed."
        confirmLabel="Delete"
        loading={mutateStatus === RequestStatus.Loading}
        onConfirm={() => void handleDelete()}
      />
    </div>
  )
}
