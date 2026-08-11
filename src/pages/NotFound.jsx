import Button from "../components/common/Button";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-lg flex-col items-center gap-4 px-5 py-32 text-center">
      <span className="font-display text-6xl font-extrabold text-navy/15">404</span>
      <h1 className="font-display text-2xl font-bold text-navy">Page not found</h1>
      <p className="text-sm text-navy/60">The page you're looking for doesn't exist or has moved.</p>
      <Button to="/" className="mt-2">Back to Home</Button>
    </section>
  );
}
