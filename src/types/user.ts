/** Роль пользователя (внутри userRoles или из get-user-roles). */
export interface UserRoleRef {
  id: string
  name: string
}

/** Профиль пользователя (GET /UserProfile/get-user-profiles → data[]). */
export interface UserProfile {
  userId: string
  userName: string
  image: string
  userRoles: UserRoleRef[]
  firstName: string
  lastName: string
  email: string
  phoneNumber: string
  dob: string
}

/** Конверт ответа get-user-profiles (data — массив профилей). */
export interface UsersPagedResponse {
  data: UserProfile[] | null
  errors: string[]
  statusCode: number
  pageNumber: number
  pageSize: number
  totalPage: number
  totalRecord: number
}

/** Параметры GET /UserProfile/get-user-profiles. */
export interface GetUsersParams {
  UserName?: string
  PageNumber?: number
  PageSize?: number
}
