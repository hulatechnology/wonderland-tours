import Link from "next/link";
import SiteLayout from "./(site)/layout";

// Pages that don't exist (and hidden tours) still get the site's header and footer.
export default function NotFound() {
  return (
    <SiteLayout params={Promise.resolve({})}>
      <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-28 text-center">
        <h1 className="text-5xl font-medium text-brand-dark">404</h1>
        <h2 className="mt-3 text-neutral-600">This page could not be found.</h2>
        <Link
          href="/tours"
          className="mt-8 rounded-full bg-brand-honey px-7 py-3 text-sm font-bold text-brand-dark transition hover:bg-brand-honey-dark"
        >
          See our tours
        </Link>
      </div>
    </SiteLayout>
  );
}
