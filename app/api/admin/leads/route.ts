import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  apiSuccess,
  apiValidationError,
  apiInternal,
} from "@/lib/api-response";
import { z } from "zod";

const leadQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  status: z.enum(["NEW", "CONTACTED", "CONVERTED"]).optional(),
  serviceType: z.enum(["COURSE_BOOKING", "OSD_EXAM"]).optional(),
  search: z.string().optional(),
});

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const query = Object.fromEntries(searchParams.entries());
    const validated = leadQuerySchema.safeParse(query);

    if (!validated.success) {
      return apiValidationError(validated.error);
    }

    const { page: pageNum, limit, status, serviceType, search } = validated.data;
    const skip = (pageNum - 1) * limit;

    const where: Record<string, unknown> = {};
    if (status) where.status = status;
    if (serviceType) where.serviceType = serviceType;
    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { phone: { contains: search } },
      ];
    }

    const [leads, total] = await Promise.all([
      prisma.lead.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: "desc" },
      }),
      prisma.lead.count({ where }),
    ]);

    return apiSuccess({
      leads,
      pagination: {
        page: pageNum,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch {
    return apiInternal();
  }
}
