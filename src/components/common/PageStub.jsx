import SectionHeading from "./SectionHeading";

/**
 * Placeholder for pages not yet built in this pass — keeps every route in
 * the sitemap live and reachable (per the brief's page list) without
 * inventing fake content ahead of the real page-by-page prompts.
 */
export default function PageStub({ eyebrow, title, description }) {
  return (
    <section className="mx-auto max-w-3xl px-5 py-24 lg:px-8">
      <SectionHeading eyebrow={eyebrow} title={title} description={description} />
      <p className="mt-8 text-center text-sm text-navy/40">
        This page is being built next — the layout and design system above are ready to use.
      </p>
    </section>
  );
}
