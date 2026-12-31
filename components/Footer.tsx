import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-line mt-auto">
      <div className="mx-auto flex max-w-7xl items-center gap-6 px-4 py-6">
        <Link href="/impressum" className="text-sm text-fg-muted hover:text-fg">
          Impressum
        </Link>
        <Link
          href="/datenschutz"
          className="text-sm text-fg-muted hover:text-fg"
        >
          Datenschutz
        </Link>
      </div>
    </footer>
  );
}
