import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LegalToc from "@/components/LegalToc";

export type LegalSection = {
  id: string;
  title: string;
  content: React.ReactNode;
};

const prose =
  "text-gray-600 leading-relaxed [&_p]:mb-4 [&_p:last-child]:mb-0 [&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:text-lg [&_h3]:text-[#1a1a2e] [&_a]:text-[#d4622b] [&_a]:underline [&_a]:underline-offset-2 [&_strong]:text-[#1a1a2e] " +
  "[&_ul]:my-4 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-6";

export default function LegalLayout({
  title,
  dateLabel,
  intro,
  sections,
}: {
  title: string;
  dateLabel: string;
  intro: React.ReactNode;
  sections: LegalSection[];
}) {
  const toc = sections.map(({ id, title }) => ({ id, title }));

  return (
    <>
      <Header alwaysSolid />
      <main className="bg-[#faf8f5]">
        <div className="mx-auto max-w-6xl px-4 pt-28 sm:px-6 sm:pt-32">
          <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-[#d4622b]">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-[#1a1a2e]">
                {title}
              </li>
            </ol>
          </nav>
          <h1 className="mt-6 text-3xl tracking-tight text-[#1a1a2e] sm:text-4xl">
            {title}
          </h1>
          <p className="mt-2 text-sm text-gray-500">{dateLabel}</p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 sm:pb-20 lg:grid-cols-[17rem_minmax(0,1fr)]">
          <aside className="hidden lg:block">
            <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto">
              <p className="mb-4 px-3 text-xs font-bold uppercase tracking-[0.2em] text-gray-400">
                On this page
              </p>
              <LegalToc items={toc} />
            </div>
          </aside>

          <div className="min-w-0 space-y-6">
            <div className="border-l-4 border-[#d4622b] pl-4 text-base leading-relaxed sm:pl-6 sm:text-lg text-[#1a1a2e] [&_p]:mb-4 [&_p:last-child]:mb-0 [&_a]:break-words [&_a]:text-[#d4622b] [&_a]:underline">
              {intro}
            </div>

            {sections.map((section, i) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 rounded-3xl border border-[#eee6dd] bg-white p-6 sm:p-10"
              >
                <h2 className="mb-5 text-xl tracking-tight text-[#1a1a2e] sm:text-2xl">
                  {i + 1}. {section.title}
                </h2>
                <div className={prose}>{section.content}</div>
              </section>
            ))}

            <div className="rounded-3xl border border-[#eee6dd] bg-white p-6 text-[#1a1a2e] sm:p-10">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-[#d4622b]">
                Talk to us
              </p>
              <p className="text-2xl font-bold">Manoj Malik</p>
              <div className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
                <a
                  href="mailto:info@onwardworkspaces.com"
                  className="rounded-2xl border border-[#eee6dd] p-4 transition-colors hover:border-[#d4622b]"
                >
                  <span className="block text-gray-500">Email</span>
                  <span className="break-all">info@onwardworkspaces.com</span>
                </a>
                <a
                  href="tel:+919873154484"
                  className="rounded-2xl border border-[#eee6dd] p-4 transition-colors hover:border-[#d4622b]"
                >
                  <span className="block text-gray-500">Phone</span>
                  +91 9873154484
                </a>
                <div className="rounded-2xl border border-[#eee6dd] p-4 sm:col-span-2">
                  <span className="block text-gray-500">Address</span>
                  Ground Floor, E-44/3, Okhla Industrial Area Phase II, New
                  Delhi, Delhi 110020
                </div>
              </div>
              <p className="mt-6 text-sm text-gray-500">
                We will respond as soon as reasonably possible.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
