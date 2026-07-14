import { Footer } from "@/components/footer/footer";
import { ArrowLeft, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | FEG Group",
  description:
    "Privacy Policy for FEG Group, including website, service, and SMS notification program information.",
};

const policySections = [
  {
    title: "1. Information We Collect",
    paragraphs: ["We may collect the following types of information:"],
    subsections: [
      {
        title: "1.1 Information You Provide Directly",
        items: [
          "Name",
          "Email address",
          "Phone number",
          "Billing and shipping address",
          "Order information and transaction details",
          "Any information you provide when you contact us or interact with support",
        ],
      },
      {
        title: "1.2 Automatically Collected Information",
        paragraphs: [
          "When you visit our website, we may automatically collect:",
        ],
        items: [
          "IP address",
          "Browser type and version",
          "Device information",
          "Pages visited and time spent on the site",
          "Referring URLs",
        ],
        closing:
          "This information is used for security, analytics, and to improve our services.",
      },
      {
        title: "1.3 SMS Program Data",
        paragraphs: [
          "If you opt in to receive SMS messages from us, we may collect:",
        ],
        items: [
          "Your mobile phone number",
          "Time and date of messages sent and received",
          "Delivery and engagement information, such as delivery status and opt-outs",
        ],
      },
    ],
  },
  {
    title: "2. How We Use Your Information",
    paragraphs: ["We use your information to:"],
    items: [
      "Provide and operate our services",
      "Process and fulfill orders and payments",
      "Send order confirmations, shipping updates, and account notifications",
      "Communicate with you about support, security, or service-related issues",
      "Maintain and improve our website and internal systems",
      "Comply with legal obligations and prevent fraud or abuse",
    ],
    closing: "We do not sell your personal information.",
  },
  {
    title: "3. Legal Basis for Processing (EEA/UK Users)",
    paragraphs: [
      "If you are located in the EEA or UK, we process your information based on:",
    ],
    items: [
      "Your consent, such as when you opt in to SMS or marketing messages",
      "Contractual necessity, to provide the services you request",
      "Legitimate interests, such as preventing fraud and improving our services",
      "Legal obligations, such as tax and accounting requirements",
    ],
  },
  {
    title: "4. Cookies and Tracking Technologies",
    paragraphs: ["We may use cookies and similar technologies to:"],
    items: [
      "Remember your preferences",
      "Analyze site traffic and performance",
      "Improve user experience",
    ],
    closing:
      "You can control cookies through your browser settings, but disabling cookies may impact some features of the site.",
  },
  {
    title: "5. Sharing of Information",
    paragraphs: ["We may share your information with:"],
    items: [
      "Service providers, such as payment processors, hosting providers, SMS gateways, and analytics tools, strictly to operate our services",
      "Professional advisors, such as lawyers and accountants, where necessary",
      "Authorities, if required by law or to protect our rights, users, or the public",
    ],
    closing:
      "We do not sell or lease your personal information to third parties.",
  },
  {
    title: "6. Data Retention",
    paragraphs: ["We retain personal data only for as long as necessary to:"],
    items: [
      "Provide our services and operate our business",
      "Comply with legal, tax, and accounting obligations",
      "Resolve disputes and enforce our agreements",
    ],
    closing: "When data is no longer needed, we will delete or anonymize it.",
  },
  {
    title: "7. Security",
    paragraphs: [
      "We use reasonable technical and organizational measures to protect your information against unauthorized access, loss, or misuse. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.",
    ],
  },
  {
    title: "8. Your Rights",
    paragraphs: ["Depending on your location, you may have the right to:"],
    items: [
      "Access the personal data we hold about you",
      "Request correction of inaccurate data",
      "Request deletion of your data, where applicable",
      "Object to or restrict certain types of processing",
      "Withdraw consent at any time, for example by replying STOP to SMS messages",
    ],
    closing: "To exercise these rights, contact us at contact@grupofeg.com.",
  },
  {
    title: "9. SMS Program and Opt-Out",
    paragraphs: ["If you opt in to our SMS program, you can:"],
    items: [
      "Reply STOP to any message to cancel SMS communications",
      "Reply HELP to receive assistance",
    ],
    closing: "For more details, please see our SMS Policy, when available.",
  },
  {
    title: "10. International Transfers",
    paragraphs: [
      "FEG Group is based in the United States and operates with an international business presence. If you access our services from outside the United States, your data may be transferred and processed in the United States or other countries that may not have the same level of data protection as your home jurisdiction.",
      "We take steps to ensure that your data is treated securely and in accordance with this Privacy Policy.",
    ],
  },
  {
    title: "11. Changes to This Policy",
    paragraphs: [
      'We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated "Last updated" date. We encourage you to review this Policy periodically.',
    ],
  },
  {
    title: "12. Contact Us",
    paragraphs: [
      "If you have any questions or concerns about this Privacy Policy, please contact us:",
    ],
  },
];

export default function PrivacyPolicyPage() {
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
              Privacy Policy
            </p>
            <h1 className="font-heading text-4xl font-black tracking-tight md:text-6xl">
              Privacy Policy
            </h1>
            <p className="mt-5 text-sm font-semibold text-muted-foreground">
              Last updated: November 14, 2025
            </p>
            <p className="mt-8 max-w-[760px] text-base leading-8 text-muted-foreground md:text-lg">
              This Privacy Policy explains how FEG Group Holding (&quot;FEG
              Group&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;)
              collects, uses, and protects your personal information when you
              visit our website grupofeg.com or use our services, including our
              SMS notification program.
            </p>
            <p className="mt-5 max-w-[760px] text-base leading-8 text-muted-foreground md:text-lg">
              By using our website or services, you agree to the collection and
              use of information in accordance with this Policy.
            </p>
          </div>

          <div className="space-y-12">
            {policySections.map((section) => (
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

                {section.items ? <PolicyList items={section.items} /> : null}

                {section.subsections?.map((subsection) => (
                  <div key={subsection.title} className="mt-8">
                    <h3 className="font-heading text-lg font-bold text-foreground">
                      {subsection.title}
                    </h3>
                    {subsection.paragraphs?.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="mt-4 text-base leading-8 text-muted-foreground"
                      >
                        {paragraph}
                      </p>
                    ))}
                    {subsection.items ? (
                      <PolicyList items={subsection.items} />
                    ) : null}
                    {subsection.closing ? (
                      <p className="mt-5 text-base leading-8 text-muted-foreground">
                        {subsection.closing}
                      </p>
                    ) : null}
                  </div>
                ))}

                {section.closing ? (
                  <p className="mt-5 text-base leading-8 text-muted-foreground">
                    {section.closing}
                  </p>
                ) : null}

                {section.title === "12. Contact Us" ? (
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

function PolicyList({ items }: { items: string[] }) {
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
