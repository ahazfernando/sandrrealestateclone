export type UserStatus = "pending" | "approved" | "rejected";

export type UserRole = "admin" | "staff";

export type AppUserProfile = {
  uid: string;
  email: string;
  firstName: string;
  lastName: string;
  displayName: string;
  status: UserStatus;
  role: UserRole;
  createdAt: string;
  updatedAt?: string;
  approvedAt?: string;
  approvedBy?: string;
};
