import { MessageSquareText, ShieldCheck } from "lucide-react";
import Link from "next/link";

const SmsOptIn = () => {
  return (
    <section
      id="sms-opt-in"
      className="bg-background px-6 py-28 relative overflow-hidden"
    >
      <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/6 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[560px] rounded-2xl border border-border bg-card/70 p-6 shadow-2xl shadow-black/20 backdrop-blur md:p-8">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <MessageSquareText className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-primary">
              SMS Updates
            </p>
            <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground">
              Join FEG Group messages
            </h2>
          </div>
        </div>

        <form className="space-y-6">
          <div>
            <label
              htmlFor="sms-phone"
              className="mb-2 block text-sm font-bold text-foreground"
            >
              Enter your phone number:
            </label>
            <input
              id="sms-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              placeholder="+44 7 418316986"
              className="h-12 w-full rounded-lg border border-border bg-background px-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
            />
          </div>

          <label className="flex items-start gap-3 text-sm leading-6 text-foreground">
            <input
              type="checkbox"
              required
              className="mt-1 h-4 w-4 shrink-0 rounded border-border accent-primary"
            />
            <span>
              By checking this box and clicking &quot;Submit&quot;, you
              expressly agree to receive recurring marketing and promotional SMS
              messages from FEG Group, including offers, product updates, and
              special promotions. Message frequency may vary. Message and data
              rates may apply. Reply STOP to cancel or HELP for assistance.
            </span>
          </label>

          <label className="flex items-start gap-3 text-sm leading-6 text-foreground">
            <input
              type="checkbox"
              required
              className="mt-1 h-4 w-4 shrink-0 rounded border-border accent-primary"
            />
            <span>
              I agree to the{" "}
              <Link
                href="/terms-and-conditions"
                className="font-semibold text-primary underline underline-offset-4"
              >
                Terms and Conditions
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy-policy"
                className="font-semibold text-primary underline underline-offset-4"
              >
                Privacy Policy
              </Link>
              .
            </span>
          </label>

          <button
            type="submit"
            className="flex h-12 w-full items-center justify-center rounded-lg bg-primary px-6 text-sm font-extrabold uppercase tracking-[0.16em] text-primary-foreground transition-transform hover:scale-[1.01] active:scale-[0.99]"
          >
            Submit
          </button>
        </form>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-xs text-muted-foreground">
          <ShieldCheck className="h-3.5 w-3.5 text-primary" />
          <Link href="/privacy-policy" className="hover:text-primary">
            Privacy Policy
          </Link>
          <span>|</span>
          <Link href="/terms-and-conditions" className="hover:text-primary">
            Terms of Service
          </Link>
        </div>
      </div>
    </section>
  );
};

export { SmsOptIn };
