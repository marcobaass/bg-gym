import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Link from "next/link";

export default function Impressum() {
  return (
    <>
      <Header />
      <div lang="de" className="mx-auto mt-4 max-w-xl w-full space-y-4 p-4">
        <Link
          href="/"
          className="text-sm text-fg-muted hover:text-fg inline-block"
        >
          ← Zurück zur Startseite
        </Link>
        <h1 className="text-[28px] font-semibold">Impressum</h1>
        <section className="space-y-2">
          <h2 className="text-lg font-semibold">Angaben gemäß § 5 DDG</h2>
          <p className="text-sm text-fg-muted leading-relaxed">
            Marco Baaß
            <br />
            Pasteurstr. 53
            <br />
            10407 Berlin
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold">Kontakt</h2>
          <p className="text-sm text-fg-muted leading-relaxed">
            E-Mail:{" "}
            <a
              href="mailto:picture@marcobaass.com"
              className="text-accent hover:text-accent-hover"
            >
              picture@marcobaass.com
            </a>
          </p>
        </section>
      </div>
      <Footer />
    </>
  );
}
