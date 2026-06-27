import api from './axios'
import type { ApiResponse } from '@/types/api'
import type {
  GetUsersParams,
  UserRoleRef,
  UsersPagedResponse,
} from '@/types/user'

export const userApi = {
  getUsers: (params?: GetUsersParams) =>
    api.get<UsersPagedResponse>('/UserProfile/get-user-profiles', { params }),

  /** ⚠️ Доступно только Admin/SuperAdmin (иначе 403). */
  getRoles: () =>
    api.get<ApiResponse<UserRoleRef[]>>('/UserProfile/get-user-roles'),

  deleteUser: (id: string) =>
    api.delete('/UserProfile/delete-user', { params: { id } }),

  addRole: (userId: string, roleId: string) =>
    api.post<ApiResponse<unknown>>('/UserProfile/addrole-from-user', null, {
      params: { UserId: userId, RoleId: roleId },
    }),

  removeRole: (userId: string, roleId: string) =>
    api.delete('/UserProfile/remove-role-from-user', {
      params: { UserId: userId, RoleId: roleId },
    }),
}
