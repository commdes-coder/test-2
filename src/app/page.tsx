export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center gap-6 px-6 text-center">
        <span className="rounded-full border border-white/20 px-4 py-1 text-sm text-slate-300">
          test-2
        </span>
        <h1 className="text-5xl font-semibold tracking-tight sm:text-6xl">
          test-2 is live
        </h1>
        <p className="max-w-2xl text-lg text-slate-300 sm:text-xl">
          A fresh Next.js app created, versioned, and deployed for this request.
        </p>
      </div>
    </main>
  );
}
