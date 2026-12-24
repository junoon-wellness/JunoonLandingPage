import type { Metadata } from "next";
import ContactForm from "@/components/cta/ContactForm";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";

export const metadata: Metadata = {
  title: "Contact - Junoon",
  description: "Get in touch with the Junoon Wellness team.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div id="top">
    {/* The shared top menu and footer (landing sweep B5); the light reading area stays. */}
    <SiteHeader />
    <main className="bg-cream px-6 py-10 text-bark sm:px-10">
      <div className="mx-auto max-w-2xl">
        <header className="border-b border-linen pb-8">
          <p className="font-mono text-xs uppercase tracking-widest text-driftwood">Support</p>
          <h1 className="mt-3 font-serif text-4xl font-normal leading-tight">Contact us</h1>
          <p className="mt-3 font-sans text-base leading-relaxed text-soil">
            Have a question, feedback, or need help with the Junoon app? Fill out the form below and we&apos;ll get back to you.
          </p>
        </header>

        <div className="mt-8">
          <ContactForm />
        </div>

        <footer className="mt-12 border-t border-linen pt-8">
          <p className="font-sans text-sm text-driftwood">
            You can also reach us directly at{" "}
            <a
              href="mailto:admin@junoonwellness.com"
              className="text-clay underline underline-offset-2 hover:text-clay700"
            >
              admin@junoonwellness.com
            </a>
          </p>
        </footer>
      </div>
    </main>
    <SiteFooter />
    </div>
  );
}
