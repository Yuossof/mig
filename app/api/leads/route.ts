import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { createLeadSchema } from "@/lib/validations";
import { rateLimit } from "@/lib/rate-limit";
import {
  apiSuccess,
  apiError,
  apiValidationError,
  apiInternal,
} from "@/lib/api-response";

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  const realIp = req.headers.get("x-real-ip");
  if (realIp) return realIp;
  return "unknown";
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const rl = rateLimit(ip, { windowMs: 60_000, maxRequests: 10 });

    if (!rl.success) {
      return apiError("Too many requests. Please try again later.", 429);
    }

    const body = await req.json();
    const validated = createLeadSchema.safeParse(body);

    if (!validated.success) {
      return apiValidationError(validated.error);
    }

    const { website, ...leadData } = validated.data;

    if (website && website.length > 0) {
      return apiSuccess({ success: true, message: "Thank you!" }, 201);
    }

    const lead = await prisma.lead.create({
      data: {
        name: leadData.name,
        phone: leadData.phone,
        serviceType: leadData.serviceType,
        ip: ip !== "unknown" ? ip : null,
        userAgent: req.headers.get("user-agent") || null,
      },
    });

    return apiSuccess({ success: true, id: lead.id }, 201);
  } catch {
    return apiInternal();
  }
}
