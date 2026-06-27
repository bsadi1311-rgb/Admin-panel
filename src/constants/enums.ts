/**
 * Статусы и роли (ТЗ §19).
 */

export enum OrderStatus {
  Ready = 'Ready',
  Shipped = 'Shipped',
  Received = 'Received',
}

export enum PaymentStatus {
  Paid = 'Paid',
  Pending = 'Pending',
}

export enum UserRole {
  Admin = 'Admin',
  User = 'User',
}

/** Статусы загрузки для срезов Redux (pending/fulfilled/rejected). */
export enum RequestStatus {
  Idle = 'idle',
  Loading = 'loading',
  Succeeded = 'succeeded',
  Failed = 'failed',
}
