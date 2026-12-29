import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-6 text-center">
      <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#f26b1d]">
        404
      </p>
      <h1 className="mt-6 font-[family-name:var(--font-display)] text-5xl font-extrabold text-white">
        Page not found
      </h1>
      <p className="mt-4 text-base text-white/60">
        That link doesn&apos;t exist, but we&apos;re still here.
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex items-center rounded-full bg-[#f26b1d] px-6 py-3 text-xs font-bold uppercase tracking-widest text-white hover:bg-[#ff7a30]"
      >
        Back to home
      </Link>
    </section>
  );
}