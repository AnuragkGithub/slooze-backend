export function checkRole(userRole: string, allowedRoles: string[]) {
  if (!allowedRoles.includes(userRole)) {
    throw new Error("Access Denied: Role not allowed");
  }
}