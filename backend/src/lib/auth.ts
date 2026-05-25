import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";
import crypto from "crypto";
import { admin } from "better-auth/plugins";
import { ac, ADMIN, CUSTOMER, KITCHEN, MANAGER, STAFF } from "./permissions";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "mongodb",
  }),
  // so that we ca have a uniform id across all models(prisma schema)
  advanced: {
    database: {
      generateId: () => {
        return crypto.randomBytes(16).toString("hex");
      },
    },
  },
  emailAndPassword: {
    enabled: true,
    autoSignIn: true, // Automatically sign in users after they sign up
  },
  account: {
    accountLinking: {
      enabled: true,
    },
  },
  baseURL: "http://localhost:5000",
  trustedOrigins: [process.env.CLIENT_URL || "http://localhost:5173"],
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
  plugins: [
    admin({
      defaultRole: "CUSTOMER",
      ac: ac,
      roles: { ADMIN, MANAGER, STAFF, KITCHEN, CUSTOMER }, // Register all roles with the admin plugin
    }),
  ],
  user: {
    additionalFields: {
      gender: {
        type: "string",
        required: false,
      },
      age: {
        type: "string",
        required: false,
      },
      status: {
        type: "string",
        required: false,
        defaultValue: "active",
      },
    },
  },
});
