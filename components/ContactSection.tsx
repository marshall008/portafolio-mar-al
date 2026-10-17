import type { About } from "@/lib/content";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import ContactForm from "./ContactForm";

export default function ContactSection({
  about,
  dict,
  locale,
}: {
  about: About;
  dict: Dictionary;
  locale: Locale;
}) {
  return (
    <section className="w-full px-edge-mobile md:px-edge-desktop pt-32 md:pt-44 pb-24 md:pb-32">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-gutter">
        <div className="md:col-span-6 flex flex-col justify-between gap-12">
          <div>
            <h1 className="font-display font-black uppercase leading-[0.85] text-[length:clamp(3.5rem,10vw,9rem)] mb-8">
              {dict.contact.heading1}
              <br />
              <span className="text-primary">{dict.contact.heading2}</span>
            </h1>
            <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-md">
              {dict.contact.intro}
            </p>
          </div>
          <div>
            <p className="font-label text-label uppercase text-outline mb-2">
              {dict.contact.locationLabel}
            </p>
            <p className="font-display text-2xl font-bold">{about.location}</p>
          </div>
        </div>

        <div className="md:col-span-6">
          <ContactForm dict={dict} locale={locale} />
        </div>
      </div>
    </section>
  );
}
