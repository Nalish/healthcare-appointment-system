
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import prisma from "./lib/prisma";

export const {
  handlers,
  auth,
  signIn,
  signOut,
} = NextAuth({
  providers: [
    Credentials({
      name: "Demo Login",

      credentials: {
        email: {
          label: "Email",
          type: "email",
        },
      },

      async authorize(credentials) {
        const email = credentials?.email;

        if (typeof email !== "string" || !email) {
          return null;
        }

        // Only allow the currently selected demo account.
        if (email !== process.env.DEMO_USER_EMAIL) {
          return null;
        }

        const dbUser = await prisma.user.findUnique({
          where: {
            email,
          },
          select: {
            id: true,
            fullName: true,
            email: true,
            role: true,
            isActive: true,
          },
        });

        if (!dbUser || !dbUser.isActive) {
          return null;
        }

        return {
          id: dbUser.id,
          name: dbUser.fullName,
          email: dbUser.email,
          role: dbUser.role,
        };
      },
    }),
  ],

  session: {
    strategy: "jwt",
  },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.userId = user.id;
        token.role = user.role;
      }

      return token;
    },

    async session({ session, token }) {
      if (
        session.user &&
        typeof token.userId === "string" &&
        typeof token.role === "string"
      ) {
        Object.assign(session.user, {
          id: token.userId,
          role: token.role,
        });
      }

      return session;
    },
  },

  pages: {
    signIn: "/signin",
  },
});
