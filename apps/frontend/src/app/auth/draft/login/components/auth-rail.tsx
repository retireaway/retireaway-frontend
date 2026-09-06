import * as React from "react";
import * as Lucide from "lucide-react";

export type AuthState = "initial" | "pending" | "success" | "failure";

export interface AuthRailProps {
  state?: AuthState;
  email?: string;
  contextTitle?: string;
  contextSubtitle?: string;
}

export function AuthRail({
  state = "initial",
  email = "jane.smith@example.com",
  contextTitle,
  contextSubtitle,
}: AuthRailProps) {
  const [currentEmail, setCurrentEmail] = React.useState(email);
  const [timer, setTimer] = React.useState(10);

  React.useEffect(() => {
    if (state === "success") {
      setTimer(10);
      const interval = setInterval(() => {
        setTimer((t) => Math.max(t - 1, 0));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [state]);

  return (
    <div className="flex w-full flex-col rounded-2xl border border-brand-base/10 bg-brand-surface-light p-6 shadow-xl sm:p-8">
      {state === "initial" && (
        <InitialState
          email={currentEmail}
          setEmail={setCurrentEmail}
          title={contextTitle}
          subtitle={contextSubtitle}
        />
      )}

      {state === "pending" && (
        <PendingState
          email={currentEmail}
          title={contextTitle}
          subtitle={contextSubtitle}
        />
      )}

      {state === "success" && (
        <SuccessState email={currentEmail} timer={timer} />
      )}

      {state === "failure" && <FailureState email={currentEmail} />}

      {/* Security & Trust Footer */}
      <div className="mt-8 border-t border-brand-base/10 pt-5 text-center">
        <div className="flex items-center justify-center gap-1.5 text-xs text-brand-text-muted">
          <Lucide.ShieldCheck className="size-4 text-brand-primary" />
          <span>Passwordless & secure — no passwords to remember.</span>
        </div>
        <p className="mt-2 text-[11px] text-brand-text-lighter">
          By continuing, you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
}

function InitialState({
  email,
  setEmail,
  title,
  subtitle,
}: {
  email: string;
  setEmail: (val: string) => void;
  title?: string;
  subtitle?: string;
}) {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <div className="flex size-10 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
          <Lucide.Bird className="size-5" />
        </div>
        <h2 className="text-2xl font-semibold tracking-tight text-brand-text">
          {title ?? "Welcome to RetireAway"}
        </h2>
        <p className="text-sm leading-relaxed text-brand-text-muted">
          {subtitle ??
            "Sign in or create your account to save your matches, calculate timelines, and access vetted relocation guides."}
        </p>
      </div>

      <div className="my-6">
        {/* Google Auth Button */}
        <button
          type="button"
          className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-full border border-brand-base/20 bg-brand-surface-light px-6 py-3 text-sm font-semibold text-brand-text transition-colors hover:border-brand-primary hover:bg-neutral-50"
        >
          <svg className="size-4" viewBox="0 0 24 24">
            <path
              fill="#EA4335"
              d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.3 9 5 12 5z"
            />
            <path
              fill="#4285F4"
              d="M23.5 12.3c0-.8-.1-1.7-.2-2.3H12v4.6h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.9z"
            />
            <path
              fill="#FBBC05"
              d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.3 0 15s.7 5.3 1.9 7.7l3.7-2.9z"
            />
            <path
              fill="#34A853"
              d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.3-6.4-5.2L1.9 16C3.7 19.7 7.5 23 12 23z"
            />
          </svg>
          <span>Continue with Google</span>
        </button>

        <div className="my-5 flex items-center gap-3">
          <div className="h-px grow bg-brand-base/10" />
          <span className="text-xs font-medium text-brand-text-lighter">
            or continue with email
          </span>
          <div className="h-px grow bg-brand-base/10" />
        </div>

        {/* Email Magic Link Form */}
        <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-brand-text">
              Email address
            </label>
            <div className="flex h-12 w-full items-center gap-3 rounded-xl border border-brand-base/20 bg-brand-surface-light px-3.5 focus-within:border-brand-primary focus-within:ring-2 focus-within:ring-brand-primary/10">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full text-sm text-brand-text outline-none placeholder:text-brand-text-lighter"
              />
              <Lucide.Mail className="size-4 shrink-0 text-brand-text-muted" />
            </div>
          </div>

          <button
            type="submit"
            className="mt-1 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-primary px-6 py-3.5 text-sm font-semibold text-brand-surface shadow-[0_10px_20px_-10px_rgba(28,59,48,0.7)] transition-all hover:bg-brand-primary-dark"
          >
            <span>Send magic link</span>
            <Lucide.ArrowRight className="size-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

function PendingState({
  email,
  title,
  subtitle,
}: {
  email: string;
  title?: string;
  subtitle?: string;
}) {
  return (
    <div className="flex flex-col">
      <div className="flex flex-col gap-2">
        <div className="flex size-10 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
          <Lucide.Bird className="size-5" />
        </div>
        <h2 className="text-2xl font-semibold tracking-tight text-brand-text">
          {title ?? "Welcome to RetireAway"}
        </h2>
        <p className="text-sm leading-relaxed text-brand-text-muted">
          {subtitle ??
            "Sign in or create your account to save your matches, calculate timelines, and access vetted relocation guides."}
        </p>
      </div>

      <div className="my-6">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-brand-text-muted">
            Email address
          </label>
          <div className="flex h-12 w-full items-center gap-3 rounded-xl border border-brand-base/15 bg-neutral-100 px-3.5 opacity-80">
            <input
              type="email"
              disabled
              value={email}
              className="w-full text-sm text-brand-text-muted outline-none"
            />
            <Lucide.Mail className="size-4 shrink-0 text-brand-text-lighter" />
          </div>
        </div>

        <button
          type="button"
          disabled
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-brand-primary/80 px-6 py-3.5 text-sm font-semibold text-brand-surface shadow-sm"
        >
          <span>Sending magic link</span>
          <Lucide.LoaderCircle className="size-4 animate-spin" />
        </button>
      </div>
    </div>
  );
}

function SuccessState({
  email,
  timer,
}: {
  email: string;
  timer: number;
}) {
  return (
    <div className="flex flex-col items-start gap-4 py-2">
      <div className="flex size-12 items-center justify-center rounded-2xl bg-brand-primary/10 text-brand-primary">
        <Lucide.MailCheck className="size-6" />
      </div>

      <div className="flex flex-col gap-1.5">
        <h2 className="text-2xl font-semibold tracking-tight text-brand-text">
          Check your inbox
        </h2>
        <p className="text-sm leading-relaxed text-brand-text-muted">
          We sent a secure sign-in link to{" "}
          <strong className="font-semibold text-brand-text underline">{email}</strong>.
          Click the link in your email to sign in instantly.
        </p>
      </div>

      <div className="w-full rounded-xl border border-brand-primary/20 bg-brand-primary/5 p-4 text-xs text-brand-primary">
        <div className="flex items-center gap-2">
          <Lucide.Sparkles className="size-4 shrink-0" />
          <span>No password required. The link stays valid for 15 minutes.</span>
        </div>
      </div>

      <div className="mt-2 flex w-full items-center justify-between gap-3 border-t border-brand-base/10 pt-4">
        <span className="text-xs text-brand-text-muted">Didn't receive it?</span>
        {timer === 0 ? (
          <button
            type="button"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-brand-primary/10 px-4 py-2 text-xs font-semibold text-brand-primary transition-colors hover:bg-brand-primary/20"
          >
            <span>Resend link</span>
            <Lucide.RefreshCcw className="size-3.5" />
          </button>
        ) : (
          <button
            type="button"
            disabled
            className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 px-4 py-2 text-xs font-medium text-brand-text-lighter"
          >
            <span>Resend link in</span>
            <span className="font-semibold">{timer}s</span>
          </button>
        )}
      </div>
    </div>
  );
}

function FailureState({ email }: { email: string }) {
  return (
    <div className="flex flex-col items-start gap-4 py-2">
      <div className="flex size-12 items-center justify-center rounded-2xl bg-brand-accent/10 text-brand-accent">
        <Lucide.AlertCircle className="size-6" />
      </div>

      <div className="flex flex-col gap-1.5">
        <h2 className="text-2xl font-semibold tracking-tight text-brand-text">
          Something went wrong
        </h2>
        <p className="text-sm leading-relaxed text-brand-text-muted">
          We were unable to send the magic link to{" "}
          <strong className="font-semibold text-brand-text">{email}</strong>. Please
          check your email address or try again in a moment.
        </p>
      </div>

      <div className="w-full rounded-xl border border-brand-accent/20 bg-brand-accent/5 p-3.5 text-xs text-brand-accent">
        Check your network connection and ensure your email address was typed correctly.
      </div>

      <button
        type="button"
        className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-accent px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-red-800"
      >
        <span>Try again</span>
        <Lucide.RefreshCcw className="size-4" />
      </button>
    </div>
  );
}
