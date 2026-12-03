export default function Loading() {
  return (
    <div
      className="flex min-h-[65vh] flex-col items-center justify-center bg-ivory px-6 pt-28 pb-20"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-gold/30 border-t-forest" />
      <p className="mt-4 font-serif text-xl tracking-wide text-charcoal">
        Preparing your Himalayan journey...
      </p>
    </div>
  );
}
