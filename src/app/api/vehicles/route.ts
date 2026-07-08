import { ok, withErrors } from "@/server/http";
import { vehicleService } from "@/server/services/vehicle.service";

export const dynamic = "force-dynamic";

export const GET = withErrors(async () => {
  const vehicles = await vehicleService.listPublished();
  return ok(vehicles);
});
