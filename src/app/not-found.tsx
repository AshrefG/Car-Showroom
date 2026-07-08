import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[100dvh] flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="font-mono text-sm text-frost-muted">404</p>
      <h1 className="display-tight text-4xl font-bold md:text-6xl">
        Wrong exit.
      </h1>
      <p className="max-w-sm text-frost-muted">
        This road does not exist. The showroom is one turn back.
      </p>
      <Link
        href="/"
        className="mt-2 inline-flex h-12 items-center rounded-full bg-accent px-7 text-sm font-semibold text-white transition-colors hover:bg-accent-bright"
      >
        Back to the showroom
      </Link>
    </main>
  );
}
