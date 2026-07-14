import { Footer } from "@/components/footer/footer";
import { ArrowLeft, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms and Conditions | FEG Group",
  description:
    "Terms and Conditions for accessing and using websites, services, and communications provided by FEG Group.",
};

const termsSections = [
  {
    title: "1. Use of Our Services",
    paragraphs: [
      "You agree to use our services only for lawful purposes and in compliance with these Terms and all applicable laws and regulations.",
      "You may not:",
    ],
    items: [
      "Use our services to send spam, fraudulent, deceptive, or illegal content",
      "Interfere with the security or operation of our systems",
      "Attempt to reverse-engineer, modify, or copy any part of the platform beyond what is expressly allowed",
      "Use our services in a way that violates any carrier, messaging, or data-protection rules",
    ],
  },
  {
    title: "2. Accounts and Information",
    paragraphs: [
      "When you provide information to FEG Group, you agree that all information is accurate, complete, and up to date.",
      "You are responsible for:",
    ],
    items: [
      "Maintaining the confidentiality of any credentials associated with your use of our services",
      "All activities that occur under your login, account, or devices",
    ],
    closing: "Please notify us immediately if you suspect unauthorized access.",
  },
  {
    title: "3. SMS and Communications",
    paragraphs: [
      "FEG Group may send you transactional or service-related communications, including SMS messages, if you have opted in or if such messages are necessary to provide the service you requested, such as order confirmations and shipping updates.",
      "Our SMS program is further described in our SMS Policy, which is incorporated into these Terms by reference.",
      "You can opt out of SMS messages at any time by replying STOP. Standard message and data rates may apply.",
    ],
  },
  {
    title: "4. Third-Party Services",
    paragraphs: [
      "We may use third-party service providers, such as hosting, payment, SMS gateways, and analytics providers. We are not responsible for the content, policies, or practices of third-party websites or services outside our control.",
    ],
  },
  {
    title: "5. Intellectual Property",
    paragraphs: [
      "All content on our website, including text, graphics, logos, and software, is owned by FEG Group or its licensors and is protected by applicable intellectual property laws.",
      "You may not use any of our trademarks, logos, or content without our prior written permission.",
    ],
  },
  {
    title: "6. Disclaimers",
    paragraphs: [
      "Our services are provided on an as-is and as-available basis. To the fullest extent permitted by law, we disclaim all warranties, express or implied, including warranties of merchantability, fitness for a particular purpose, and non-infringement.",
      "We do not guarantee that:",
    ],
    items: [
      "The services will be uninterrupted or error-free",
      "Any defects will be corrected",
      "The services will meet your specific requirements",
    ],
  },
  {
    title: "7. Limitation of Liability",
    paragraphs: [
      "To the maximum extent permitted by law, FEG Group Holding and its owners, employees, and affiliates will not be liable for any:",
    ],
    items: [
      "Indirect, incidental, special, consequential, or punitive damages",
      "Loss of profits, revenue, data, or goodwill",
    ],
    closing:
      "arising out of or related to your use of our services, even if we have been advised of the possibility of such damages. Where liability cannot be fully excluded, our total liability will be limited to the amount you paid us, if any, for the services in the 3 months preceding the event giving rise to the claim.",
  },
  {
    title: "8. Indemnification",
    paragraphs: [
      "You agree to indemnify and hold FEG Group Holding and its affiliates harmless from any claims, damages, liabilities, costs, and expenses, including reasonable attorneys' fees, arising out of:",
    ],
    items: [
      "Your use of the services",
      "Your violation of these Terms",
      "Your violation of any applicable law or third-party rights",
    ],
  },
  {
    title: "9. Governing Law and Venue",
    paragraphs: [
      "These Terms are governed by the laws of England and Wales, without regard to conflict of law principles.",
      "Any disputes arising out of or relating to these Terms or our services will be resolved in the courts of England and Wales, and you agree to submit to their jurisdiction.",
    ],
  },
  {
    title: "10. Changes to These Terms",
    paragraphs: [
      'We may update these Terms from time to time. When we do, we will update the "Last updated" date above. Your continued use of the services after such changes constitutes your acceptance of the new Terms.',
    ],
  },
  {
    title: "11. Contact",
    paragraphs: ["If you have questions about these Terms, please contact us:"],
  },
];

export default function TermsAndConditionsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-6">
          <Link
            href="/"
            className="flex items-center gap-3"
            aria-label="Return to FEG Group homepage"
          >
            <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl p-1">
              <Image
                src="https://grupofeg.com/wp-content/uploads/2024/12/Camada_1.svg"
                alt="FEG Group logo"
                width={44}
                height={44}
                className="h-full w-full object-contain"
              />
            </div>
            <span className="font-heading text-xl font-bold tracking-tighter uppercase md:text-2xl">
              FEG<span className="text-primary">GROUP</span>
            </span>
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            Back home
          </Link>
        </div>
      </header>

      <main className="relative overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-primary/8 blur-[120px]" />

        <section className="relative mx-auto max-w-[980px] px-6 pb-20 pt-20 md:pt-28">
          <div className="mb-14 border-b border-border pb-12">
            <p className="mb-5 text-[11px] font-black uppercase tracking-[0.35em] text-primary">
              Terms and Conditions
            </p>
            <h1 className="font-heading text-4xl font-black tracking-tight md:text-6xl">
              Terms and Conditions
            </h1>
            <p className="mt-5 text-sm font-semibold text-muted-foreground">
              Last updated: November 14, 2025
            </p>
            <p className="mt-8 max-w-[760px] text-base leading-8 text-muted-foreground md:text-lg">
              These Terms of Service (&quot;Terms&quot;) govern your access to
              and use of websites, services, and communications provided by FEG
              Group Holding (&quot;FEG Group&quot;, &quot;we&quot;,
              &quot;us&quot;, or &quot;our&quot;).
            </p>
            <p className="mt-5 max-w-[760px] text-base leading-8 text-muted-foreground md:text-lg">
              By accessing or using our website grupofeg.com or any of our
              services, you agree to be bound by these Terms.
            </p>
          </div>

          <div className="space-y-12">
            {termsSections.map((section) => (
              <section key={section.title} className="scroll-mt-10">
                <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground">
                  {section.title}
                </h2>

                {section.paragraphs?.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-5 text-base leading-8 text-muted-foreground"
                  >
                    {paragraph}
                  </p>
                ))}

                {section.items ? <TermsList items={section.items} /> : null}

                {section.closing ? (
                  <p className="mt-5 text-base leading-8 text-muted-foreground">
                    {section.closing}
                  </p>
                ) : null}

                {section.title === "11. Contact" ? (
                  <div className="mt-8 grid gap-4 border-y border-border py-8 md:grid-cols-3">
                    <div className="flex gap-4">
                      <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" />
                      <div>
                        <p className="text-sm font-bold uppercase tracking-[0.16em] text-foreground">
                          FEG Group Holding
                        </p>
                        <p className="mt-3 text-sm leading-7 text-muted-foreground">
                          EIN LLC: 37-2231282
                          <br />
                          8206 Louisiana Blvd NE STE A,
                          <br />
                          Albuquerque, NM 87113
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <Mail className="mt-1 h-5 w-5 shrink-0 text-primary" />
                      <div>
                        <p className="text-sm font-bold uppercase tracking-[0.16em] text-foreground">
                          Email
                        </p>
                        <a
                          href="mailto:contact@grupofeg.com"
                          className="mt-3 inline-flex text-sm text-muted-foreground transition-colors hover:text-primary"
                        >
                          contact@grupofeg.com
                        </a>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <Phone className="mt-1 h-5 w-5 shrink-0 text-primary" />
                      <div>
                        <p className="text-sm font-bold uppercase tracking-[0.16em] text-foreground">
                          Phone
                        </p>
                        <a
                          href="tel:+447418316986"
                          className="mt-3 inline-flex text-sm text-muted-foreground transition-colors hover:text-primary"
                        >
                          +44 7 418316986
                        </a>
                      </div>
                    </div>
                  </div>
                ) : null}
              </section>
            ))}
          </div>

          <p className="mt-16 text-[11px] font-black uppercase tracking-[0.25em] text-muted-foreground">
            FEG Group @2026 | All rights are reserved
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}

function TermsList({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 space-y-3 text-base leading-7 text-muted-foreground">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
