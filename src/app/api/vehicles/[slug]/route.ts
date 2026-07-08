import { NextRequest } from "next/server";
import { fail, ok } from "@/server/http";
import { vehicleService } from "@/server/services/vehicle.service";
import { HttpError } from "@/server/http";

export const dynamic = "force-dynamic";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  try {
    const { slug } = await params;
    const vehicle = await vehicleService.getBySlug(slug);
    return ok(vehicle);
  } catch (error) {
    if (error instanceof HttpError) return fail(error.status, error.message);
    console.error("[api/vehicles/:slug]", error);
    return fail(500, "Internal server error");
  }
}
