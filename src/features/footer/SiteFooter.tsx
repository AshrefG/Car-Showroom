"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { apiClient, extractApiError } from "@/lib/api-client";
import { newsletterSchema, type NewsletterInput } from "@/lib/validation/newsletter";
import { scrollToTarget } from "@/hooks/use-lenis";
import { NAV_LINKS, SITE } from "@/constants/site";

export function SiteFooter() {
  return (
    <footer className="border-t hairline">
      <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-12">
        <div className="grid gap-14 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.14em]">
              {SITE.shortName}
            </p>
            <p className="mt-6 max-w-sm text-2xl font-semibold leading-snug text-frost">
              New arrivals, first. One email a month, nothing else.
            </p>
            <NewsletterForm />
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-4 md:items-end">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget(link.href);
                }}
                className="text-frost-muted transition-colors duration-200 hover:text-frost"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t hairline pt-8 text-sm text-frost-dim">
          <p>{SITE.legalNote}</p>
          <p>BMW and the BMW logo are trademarks of BMW AG.</p>
        </div>
      </div>
    </footer>
  );
}

function NewsletterForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NewsletterInput>({ resolver: zodResolver(newsletterSchema) });

  const mutation = useMutation({
    mutationFn: (input: NewsletterInput) => apiClient.post("/newsletter", input),
    onSuccess: () => reset(),
  });

  if (mutation.isSuccess) {
    return (
      <p className="mt-8 text-frost" role="status">
        You are on the list. Welcome.
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit((values) => mutation.mutate(values))}
      className="mt-8 max-w-md"
      noValidate
    >
      <div className="flex gap-3">
        <div className="grow">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <Input
            id="newsletter-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.tn"
            {...register("email")}
          />
        </div>
        <button
          type="submit"
          disabled={mutation.isPending}
          aria-label="Subscribe to the newsletter"
          className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent text-white transition-colors duration-200 hover:bg-accent-bright active:scale-95 disabled:opacity-50"
        >
          {mutation.isPending ? (
            <LoaderCircle className="size-5 animate-spin" strokeWidth={2} />
          ) : (
            <ArrowRight className="size-5" strokeWidth={2} />
          )}
        </button>
      </div>
      {errors.email && (
        <p className="mt-2 text-sm text-danger" role="alert">
          {errors.email.message}
        </p>
      )}
      {mutation.isError && (
        <p className="mt-2 text-sm text-danger" role="alert">
          {extractApiError(mutation.error).message}
        </p>
      )}
    </form>
  );
}
