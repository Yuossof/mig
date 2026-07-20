"use server";

import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { createSession } from "@/lib/auth";
import { loginSchema } from "@/lib/validations";

export interface LoginState {
  error: string | null;
}

const DEFAULT_ADMIN = {
  email: "admin@mig.com",
  password: "admin123",
};

export async function login(
  _prev: LoginState,
  formData: FormData
): Promise<LoginState> {
  const validated = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!validated.success) {
    return {
      error: validated.error.issues[0]?.message ?? "Invalid input",
    };
  }

  const { email, password } = validated.data;

  const usersCount = await prisma.user.count();

  if (usersCount === 0) {
    if (
      email === DEFAULT_ADMIN.email &&
      password === DEFAULT_ADMIN.password
    ) {
      const hashedPassword = await bcrypt.hash(password, 10);

      await prisma.user.create({
        data: {
          name: "Admin",
          email,
          password: hashedPassword,
          role: "ADMIN"
        },
      });
    }
  }

  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    return { error: "Invalid email or password" };
  }

  const passwordMatch = await bcrypt.compare(password, user.password);

  if (!passwordMatch) {
    return { error: "Invalid email or password" };
  }

  await createSession(user.id, user.role);

  redirect("/dashboard");
}