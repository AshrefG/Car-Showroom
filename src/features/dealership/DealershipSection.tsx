"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { LoaderCircle, MailCheck, MapPin, Phone, Mail, Clock } from "lucide-react";
import { RevealWords, FadeUp } from "@/animations/reveal";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { apiClient, extractApiError } from "@/lib/api-client";
import { contactSchema, type ContactInput } from "@/lib/validation/contact";
import { DEALERSHIP } from "@/constants/site";

/**
 * The physical anchor of the digital journey: where the car actually
 * lives, plus a direct line to the team.
 */
export function DealershipSection() {
  return (
    <section id="dealership" className="border-t hairline">
      <div className="mx-auto max-w-[1400px] px-6 py-28 md:px-12 md:py-40">
        <RevealWords
          text="Then come see it breathe."
          className="display-tight max-w-3xl text-4xl font-bold md:text-6xl"
        />

        <div className="mt-16 grid gap-14 md:grid-cols-2">
          <FadeUp>
            <div className="flex flex-col gap-8">
              <div>
                <h3 className="text-2xl font-bold">{DEALERSHIP.name}</h3>
                <p className="mt-1 text-frost-muted">{DEALERSHIP.role}</p>
              </div>
              <ul className="flex flex-col gap-5">
                <li className="flex items-start gap-4">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-accent-bright" strokeWidth={1.8} />
                  <span className="text-frost">{DEALERSHIP.address}</span>
                </li>
                <li className="flex items-start gap-4">
                  <Phone className="mt-0.5 size-5 shrink-0 text-accent-bright" strokeWidth={1.8} />
                  <a
                    href={`tel:${DEALERSHIP.phone.replace(/\s/g, "")}`}
                    className="text-frost transition-colors hover:text-accent-bright"
                  >
                    {DEALERSHIP.phone}
                  </a>
                </li>
                <li className="flex items-start gap-4">
                  <Mail className="mt-0.5 size-5 shrink-0 text-accent-bright" strokeWidth={1.8} />
                  <a
                    href={`mailto:${DEALERSHIP.email}`}
                    className="text-frost transition-colors hover:text-accent-bright"
                  >
                    {DEALERSHIP.email}
                  </a>
                </li>
                <li className="flex items-start gap-4">
                  <Clock className="mt-0.5 size-5 shrink-0 text-accent-bright" strokeWidth={1.8} />
                  <div className="flex flex-col gap-1">
                    {DEALERSHIP.hours.map((slot) => (
                      <span key={slot.days} className="text-frost">
                        {slot.days}: {slot.hours}
                      </span>
                    ))}
                  </div>
                </li>
              </ul>
            </div>
          </FadeUp>

          <FadeUp delay={0.15}>
            <ContactForm />
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({ resolver: zodResolver(contactSchema) });

  const mutation = useMutation({
    mutationFn: (input: ContactInput) => apiClient.post("/contact", input),
    onSuccess: () => reset(),
  });

  if (mutation.isSuccess) {
    return (
      <div className="glass flex flex-col items-start gap-4 rounded-2xl p-10">
        <MailCheck className="size-8 text-accent-bright" strokeWidth={1.8} />
        <h3 className="text-2xl font-bold">Message sent.</h3>
        <p className="max-w-sm text-frost-muted">
          We reply to every message within one working day.
        </p>
        <Button variant="ghost" onClick={() => mutation.reset()}>
          Write another message
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit((values) => mutation.mutate(values))}
      className="grid gap-6"
      noValidate
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Full name" htmlFor="contact-name" error={errors.fullName?.message}>
          <Input
            id="contact-name"
            autoComplete="name"
            placeholder="Yosr Chaabane"
            {...register("fullName")}
          />
        </Field>
        <Field label="Email" htmlFor="contact-email" error={errors.email?.message}>
          <Input
            id="contact-email"
            type="email"
            autoComplete="email"
            placeholder="yosr@example.tn"
            {...register("email")}
          />
        </Field>
      </div>
      <Field label="Subject" htmlFor="contact-subject" error={errors.subject?.message}>
        <Input
          id="contact-subject"
          placeholder="Availability of the i4 in Portimao Blue"
          {...register("subject")}
        />
      </Field>
      <Field label="Message" htmlFor="contact-message" error={errors.message?.message}>
        <Textarea id="contact-message" rows={5} {...register("message")} />
      </Field>

      {mutation.isError && (
        <p className="text-sm text-danger" role="alert">
          {extractApiError(mutation.error).message}
        </p>
      )}

      <div>
        <Button size="lg" type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? (
            <>
              <LoaderCircle className="size-4 animate-spin" strokeWidth={2} />
              Sending
            </>
          ) : (
            "Send message"
          )}
        </Button>
      </div>
    </form>
  );
}
