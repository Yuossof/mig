import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { updateLeadStatusSchema } from "@/lib/validations";
import {
  apiSuccess,
  apiNotFound,
  apiValidationError,
  apiInternal,
} from "@/lib/api-response";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_req: NextRequest, ctx: RouteContext) {
  try {
    const { id } = await ctx.params;
    const lead = await prisma.lead.findUnique({ where: { id } });

    if (!lead) return apiNotFound("Lead");
    return apiSuccess(lead);
  } catch {
    return apiInternal();
  }
}

export async function PATCH(req: NextRequest, ctx: RouteContext) {
  try {
    const { id } = await ctx.params;
    const existing = await prisma.lead.findUnique({ where: { id } });
    if (!existing) return apiNotFound("Lead");

    const body = await req.json();
    const validated = updateLeadStatusSchema.safeParse(body);

    if (!validated.success) {
      return apiValidationError(validated.error);
    }

    const lead = await prisma.lead.update({
      where: { id },
      data: { status: validated.data.status },
    });

    return apiSuccess(lead);
  } catch {
    return apiInternal();
  }
}
