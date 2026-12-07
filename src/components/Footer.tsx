import Image from "next/image";
import Link from "next/link";

const footerColumns = [
  {
    title: "Solutions",
    links: [
      { label: "Managed Office", href: "/offices/managed-office-space-in-delhi" },
      { label: "Private Suites", href: "/offices/private-suites-in-delhi" },
      { label: "Virtual Office", href: "/offices/virtual-office-in-delhi" },
      { label: "Meeting Rooms & Day Passes", href: "/offices/meeting-rooms-in-delhi/day-passes-in-delhi" },
      { label: "Custom Built", href: "/offices/custom-built-in-delhi" },
    ],
  },
  {
    title: "Locations",
    links: [
      { label: "Delhi", href: "/delhi" },
      { label: "Noida", href: "/noida" },
      { label: "Gurgaon", href: "/gurgaon" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Enterprise", href: "/enterprise" },
      { label: "Contact Us", href: "/contact-us" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#faf8f5] text-gray-500 pt-16 pb-10 border-t border-gray-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 mb-14 items-start">
          {/* Logo + Bio */}
          <div className="lg:col-span-5">
            <Link href="/" className="flex items-center mb-5 group">
              <Image
                src="https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/onward-logo.webp"
                alt="Onward Workspaces"
                width={160}
                height={36}
                className="h-8 sm:h-9 w-auto object-contain group-hover:opacity-90 transition-opacity"
              />
            </Link>
            <p className="text-sm leading-relaxed text-gray-500 max-w-md">
              Established and launched in 2019, Onward Workspaces is a Delhi-based co-working space that strives to nurture innovative startups by providing them with the required support. We aim to design &amp; develop offices that change the way people feel about coming to work, foster a culture of sharing and exchange, and bring the best out of every individual.
            </p>
            <p className="mt-5 text-xs text-gray-500 max-w-md">
              <span className="font-semibold text-[#1a1a2e] block">Location:</span>
              Ground Floor, E-44/3, Okhla Industrial Area Phase II, New Delhi, South Delhi, Delhi, 110020
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-4 sm:gap-6 text-xs text-gray-500">
              <div>
                <span className="font-semibold text-[#1a1a2e] block">Sales:</span>
                <a href="tel:+919217304534" className="hover:text-[#d4622b] transition-colors">+91 92173 04534</a>
                {" | "}
                <a href="tel:+919910668152" className="hover:text-[#d4622b] transition-colors">+91 99106 68152</a>
              </div>
              <div>
                <span className="font-semibold text-[#1a1a2e] block">Email:</span>
                <a href="mailto:info@onwardworkspaces.com" className="hover:text-[#d4622b] transition-colors">info@onwardworkspaces.com</a>
              </div>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <h3 className="text-[#1a1a2e] font-semibold text-xs mb-5 uppercase tracking-widest">
                  {col.title}
                </h3>
                <ul className="space-y-3 text-sm">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="relative inline-block text-[#1a1a2e] hover:text-[#d4622b] transition-colors py-0.5 after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-[#d4622b] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-300"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-8 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Onward Coworkx Private Limited. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {[
              { label: "Privacy Policy", href: "/privacy-policy" },
              { label: "Terms of Service", href: "/terms-of-service" },
            ].map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className="relative inline-block text-[#1a1a2e] hover:text-[#d4622b] transition-colors py-0.5 after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-[#d4622b] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-300"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
