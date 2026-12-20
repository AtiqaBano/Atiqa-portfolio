import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#171426] bg-dev-grid px-6 text-center text-[#F8F3FC]">
      <p className="font-mono text-[14px] text-[#C58DEB]">
        {"Error 404"}
      </p>

      <h1 className="mt-2 bg-gradient-to-r from-[#D8B5F2] via-[#C58DEB] to-[#9E69C4] bg-clip-text text-[clamp(4.5rem,12vw,7.5rem)] font-extrabold leading-none text-transparent">
        404
      </h1>

      <h2 className="mt-3 text-[22px] font-bold text-[#F8F3FC] sm:text-[26px]">
        Page Not Found
      </h2>

      <p className="mt-2 max-w-md text-[15px] leading-relaxed text-[#CFC6D9]">
        Oops! The page or link you are looking for doesn&apos;t exist or has been moved.
      </p>

      <Link
        href="/"
        className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#C092E2] px-7 py-3 text-[14px] font-bold text-[#1D1326] transition hover:-translate-y-0.5 hover:bg-[#D3B0EF]"
      >
        <span>← Back to Portfolio</span>
      </Link>
    </main>
  );
}
