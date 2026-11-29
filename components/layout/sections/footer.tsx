import { BrandLogo } from "@/components/brand/brand-logo";
import { ACADEMY_LOGIN_URL } from "@/lib/academy";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import Link from "next/link";

const quickLinks = [
  { href: "/courses", label: "Courses" },
  { href: "/admission", label: "Admission" },
  { href: "/help", label: "Help" },
  { href: "/help/students", label: "Student Guide" },
  { href: "/payment-methods", label: "Payment Methods" },
  { href: "/womens-empowerment", label: "Women's Empowerment" },
  { href: ACADEMY_LOGIN_URL, label: "Academy Login" },
  { href: "/insights", label: "Insights" },
  { href: "/privacy", label: "Privacy" },
  { href: "/ai-agents", label: "AI Agents & A2A" },
  { href: "/terms", label: "Terms" },
  { href: "/refund-policy", label: "Payment & Cancellation" },
  { href: "/#contact", label: "Contact" },
  { href: "/#faq", label: "FAQ" },
];

const socialLinks = [
  {
    href: "https://www.facebook.com/pakishinstitute/",
    label: "Facebook",
  },
];

export const FooterSection = () => {
  return (
    <footer id="footer" className="mt-8 w-full border-t border-border bg-secondary/60 py-14 sm:py-16">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-8">
          <div className="sm:col-span-2">
            <BrandLogo href="/" imageClassName="h-12" />
            <p className="mt-4 text-muted-foreground max-w-sm">
              Practical IT &amp; AI skills across Pakistan — 1-to-1 and
              small-group live online, team training, and campus learning in
              Gulshan-e-Iqbal, Karachi on request.
            </p>
            <div className="mt-6">
              <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Authorized Partner
              </p>
              <a
                href="https://pakish.net"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-xl border border-secondary bg-secondary/30 px-4 py-2.5 opacity-80 transition-opacity hover:opacity-100"
                aria-label="Primary Infrastructure Partner — Pakish.NET"
              >
                <Image
                  src="/sponsors/pakish-net.svg"
                  alt="Pakish.NET"
                  width={100}
                  height={28}
                  className="h-7 w-auto"
                />
                <Badge variant="outline" className="text-xs font-normal">
                  Primary Infrastructure Partner
                </Badge>
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-bold text-lg">Quick Links</h3>
            {quickLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="opacity-60 hover:opacity-100 transition-opacity"
              >
                {label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-bold text-lg">Contact</h3>
            <a
              href="mailto:admin@pakish.org"
              className="opacity-60 hover:opacity-100 transition-opacity"
            >
              admin@pakish.org
            </a>
            <a
              href="https://wa.me/923008222456"
              className="opacity-60 hover:opacity-100 transition-opacity"
              target="_blank"
              rel="noopener noreferrer"
            >
              +92 300 8222456
            </a>
            <div className="pt-2">
              <h3 className="font-bold text-lg mb-2">Social</h3>
              {socialLinks.map(({ href, label }) => (
                <a
                  key={label}
                  href={href}
                  className="block opacity-60 hover:opacity-100 transition-opacity"
                  {...(href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <Separator className="my-6" />
        <section>
          <h3>
            &copy; {new Date().getFullYear()} Pakish.ORG. All rights reserved.
          </h3>
        </section>
      </div>
    </footer>
  );
};
