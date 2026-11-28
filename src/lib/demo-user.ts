
import prisma from "@/lib/prisma";

export async function getDemoUser() {
  const email =
    process.env.DEMO_USER_EMAIL ??
    "demo.patient@healthcare.test";

  return prisma.user.findUnique({
    where: { email },
    include: {
      doctorProfile: true,
    },
  });
}
