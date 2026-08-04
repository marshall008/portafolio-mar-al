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
    <section
      id="contacto"
      className="w-full bg-primary py-24 md:py-40 px-edge-mobile md:px-edge-desktop relative overflow-hidden text-on-primary"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter relative z-10">
        <div className="md:col-span-6 flex flex-col justify-between">
          <div>
            <h2 className="font-display text-headline md:text-display-lg uppercase leading-[0.9] md:leading-[0.85] mb-6 md:mb-8">
              {dict.contact.heading1}
              <br />
              {dict.contact.heading2}
            </h2>
            <p className="font-body text-body-md md:text-body-lg max-w-md opacity-90 mb-10 md:mb-12">
              {dict.contact.intro}
            </p>
          </div>
          <div className="hidden md:block">
            <p className="font-label text-label uppercase opacity-70 mb-2">
              {dict.contact.locationLabel}
            </p>
            <p className="font-body text-body-lg font-bold">{about.location}</p>
          </div>
        </div>

        <div className="md:col-span-5 md:col-start-8 mt-10 md:mt-0">
          <ContactForm dict={dict} locale={locale} />
        </div>
      </div>
    </section>
  );
}
