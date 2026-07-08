"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { CalendarCheck, LoaderCircle } from "lucide-react";
import { RevealWords, FadeUp } from "@/animations/reveal";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { apiClient, extractApiError } from "@/lib/api-client";
import { testDriveSchema, type TestDriveInput } from "@/lib/validation/test-drive";
import { useExperienceStore } from "@/stores/experience";
import { VEHICLES } from "@/constants/vehicles";
import { CTA } from "@/constants/site";

/**
 * Test-drive booking. Full state cycle: idle, submitting, success,
 * error. Validation runs client-side with the exact same Zod schema
 * the API enforces server-side.
 */
export function BookingSection() {
  const selectedVehicle = useExperienceStore((s) => s.selectedVehicle);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<TestDriveInput>({
    resolver: zodResolver(testDriveSchema),
    defaultValues: { vehicleSlug: VEHICLES[0]?.slug ?? "", message: "" },
  });

  // The range section preselects a model when its CTA was used.
  useEffect(() => {
    if (selectedVehicle) setValue("vehicleSlug", selectedVehicle);
  }, [selectedVehicle, setValue]);

  const mutation = useMutation({
    mutationFn: (input: TestDriveInput) =>
      apiClient.post("/test-drive", input),
    onSuccess: () => reset(),
  });

  const minDate = new Date(Date.now() + 24 * 60 * 60 * 1000)
    .toISOString()
    .slice(0, 10);

  return (
    <section id="book" className="border-t hairline">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-6 py-28 md:grid-cols-[1fr_1.2fr] md:px-12 md:py-40">
        <div>
          <RevealWords
            text="Take the wheel."
            className="display-tight text-4xl font-bold md:text-6xl"
          />
          <FadeUp delay={0.15}>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-frost-muted">
              Thirty minutes, your route, no obligations. A product genius
              rides along only if you want one.
            </p>
          </FadeUp>
        </div>

        <FadeUp delay={0.2}>
          {mutation.isSuccess ? (
            <div className="glass flex flex-col items-start gap-4 rounded-2xl p-10">
              <CalendarCheck className="size-8 text-accent-bright" strokeWidth={1.8} />
              <h3 className="text-2xl font-bold">Request received.</h3>
              <p className="max-w-sm text-frost-muted">
                The dealership will confirm your slot by phone within one
                working day.
              </p>
              <Button variant="ghost" onClick={() => mutation.reset()}>
                Book another slot
              </Button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit((values) => mutation.mutate(values))}
              className="grid gap-6 sm:grid-cols-2"
              noValidate
            >
              <Field label="Full name" htmlFor="fullName" error={errors.fullName?.message}>
                <Input
                  id="fullName"
                  autoComplete="name"
                  placeholder="Selim Ben Romdhane"
                  {...register("fullName")}
                />
              </Field>
              <Field label="Email" htmlFor="email" error={errors.email?.message}>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="selim@example.tn"
                  {...register("email")}
                />
              </Field>
              <Field label="Phone" htmlFor="phone" error={errors.phone?.message}>
                <Input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+216 20 123 456"
                  {...register("phone")}
                />
              </Field>
              <Field label="Model" htmlFor="vehicleSlug" error={errors.vehicleSlug?.message}>
                <Select id="vehicleSlug" {...register("vehicleSlug")}>
                  {VEHICLES.map((vehicle) => (
                    <option key={vehicle.slug} value={vehicle.slug}>
                      {vehicle.name} {vehicle.variant}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field
                label="Preferred date"
                htmlFor="preferredDate"
                error={errors.preferredDate?.message}
                className="sm:col-span-2"
              >
                <Input
                  id="preferredDate"
                  type="date"
                  min={minDate}
                  {...register("preferredDate")}
                />
              </Field>
              <Field
                label="Anything we should know?"
                htmlFor="message"
                error={errors.message?.message}
                hint="Optional"
                className="sm:col-span-2"
              >
                <Textarea
                  id="message"
                  placeholder="Preferred time of day, trade-in questions..."
                  {...register("message")}
                />
              </Field>

              {mutation.isError && (
                <p className="text-sm text-danger sm:col-span-2" role="alert">
                  {extractApiError(mutation.error).message}
                </p>
              )}

              <div className="sm:col-span-2">
                <Button size="lg" type="submit" disabled={mutation.isPending}>
                  {mutation.isPending ? (
                    <>
                      <LoaderCircle className="size-4 animate-spin" strokeWidth={2} />
                      Sending
                    </>
                  ) : (
                    CTA.testDrive
                  )}
                </Button>
              </div>
            </form>
          )}
        </FadeUp>
      </div>
    </section>
  );
}
