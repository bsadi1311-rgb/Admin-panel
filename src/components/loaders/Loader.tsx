/** Полностраничный лоадер для Suspense-fallback. */
export default function Loader() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div
        className="size-10 animate-spin rounded-full border-4 border-muted border-t-primary"
        role="status"
        aria-label="Loading"
      />
    </div>
  )
}
