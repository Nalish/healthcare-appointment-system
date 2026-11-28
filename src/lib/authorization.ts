
import { getDemoUser } from "@/lib/demo-user";
import { UserRole } from "@/generated/prisma/client";
import { NextResponse } from "next/server";

// Retrieve the seeded demo user
export async function getCurrentUser() {
  const user = await getDemoUser();

  if (!user || !user.isActive) {
    return {
      user: null,
      response: NextResponse.json(
        { message: "Demo user not found or inactive." },
        { status: 401 }
      ),
    };
  }

  return {
    user,
    response: null,
  };
}

// Check whether the seeded user has an allowed role
export async function requireRole(allowedRoles: UserRole[]) {
  const result = await getCurrentUser();

  if (result.response) {
    return result;
  }

  if (!allowedRoles.includes(result.user.role)) {
    return {
      user: null,
      response: NextResponse.json(
        { message: "You do not have permission to perform this action." },
        { status: 403 }
      ),
    };
  }

  return result;
}
