"use client";
import { useRef, useState } from "react";
import { services } from "@/content/catalog";
const fields = [
  ["description", "Project description", "textarea", true],
  ["objectives", "Business objectives (optional)", "textarea", false],
  ["website", "Existing website (optional)", "url", false],
  ["timeline", "Preferred timeline (optional)", "text", false],
  ["name", "Full name", "text", true],
  ["company", "Company (optional)", "text", false],
  ["email", "Email address", "email", true],
  ["phone", "Phone (optional)", "tel", false],
  ["notes", "Additional information (optional)", "textarea", false],
] as const;
export function QuoteForm() {
  const [step, setStep] = useState(1),
    [status, setStatus] = useState(""),
    [busy, setBusy] = useState(false),
    [done, setDone] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const lock = useRef(false);
  function advance(n: number) {
    setStatus("");
    setStep(n);
    requestAnimationFrame(() =>
      form.current
        ?.querySelector<HTMLElement>("fieldset:not([disabled]) input")
        ?.focus(),
    );
  }
  if (done)
    return (
      <div role="status">
        <h2>Thank you.</h2>
        <p>
          Your inquiry has been accepted for email delivery. Parsa will reply to
          the address you provided.
        </p>
      </div>
    );
  return (
    <form
      ref={form}
      className="quote-form"
      onSubmit={async (e) => {
        e.preventDefault();
        if (lock.current) return;
        const f = e.currentTarget;
        const servicesSelected = Array.from(
          f.querySelectorAll<HTMLInputElement>(
            'input[name="services"]:checked',
          ),
        ).map((x) => x.value);
        if (!servicesSelected.length) {
          setStatus("Choose at least one service.");
          return;
        }
        if (step === 1) {
          advance(2);
          return;
        }
        lock.current = true;
        setBusy(true);
        setStatus("");
        try {
          const data = Object.fromEntries(
            fields.map(([k]) => [
              k,
              (f.elements.namedItem(k) as HTMLInputElement).value,
            ]),
          );
          const res = await fetch("/api/quote", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              ...data,
              services: servicesSelected,
              privacy: (f.elements.namedItem("privacy") as HTMLInputElement)
                .checked,
              companyFax: (
                f.elements.namedItem("companyFax") as HTMLInputElement
              ).value,
            }),
          });
          const result = await res.json();
          if (res.ok && result.accepted === true) setDone(true);
          else
            setStatus(
              res.status === 429
                ? "Too many requests. Please try again in a minute."
                : "We couldn’t send your inquiry. Your answers are still here. Try again or call Nexuel.",
            );
        } catch {
          setStatus("The connection failed. Please try again.");
        } finally {
          lock.current = false;
          setBusy(false);
        }
      }}
    >
      <p className="eyebrow">
        Step {step} of 2{" "}
        <progress aria-label="Quote progress" value={step} max={2} />
      </p>
      {[1, 2].map((n) => (
        <fieldset key={n} hidden={step !== n} disabled={step !== n}>
          <legend>{n === 1 ? "Your project" : "Contact details"}</legend>
          {n === 1 && (
            <div>
              <p>Which services do you need?</p>
              {services.map((s) => (
                <label className="check" key={s.slug}>
                  <input type="checkbox" name="services" value={s.slug} />
                  {s.title}
                </label>
              ))}
            </div>
          )}
          {fields
            .slice(n === 1 ? 0 : 4, n === 1 ? 4 : undefined)
            .map(([key, label, type, required]) => (
              <label key={key}>
                {label}
                {type === "textarea" ? (
                  <textarea name={key} required={required} maxLength={2000} />
                ) : (
                  <input
                    name={key}
                    type={type}
                    required={required}
                    maxLength={250}
                  />
                )}
              </label>
            ))}
          {n === 2 && (
            <label className="check">
              <input type="checkbox" name="privacy" required />
              <span>
                I have read the{" "}
                <a href="/privacy/" target="_blank" rel="noreferrer">
                  privacy policy
                </a>
                .
              </span>
            </label>
          )}
        </fieldset>
      ))}
      <label hidden>
        Leave empty
        <input name="companyFax" tabIndex={-1} autoComplete="off" />
      </label>
      <p role="alert">{status}</p>
      <div className="actions">
        {step === 2 && (
          <button type="button" onClick={() => advance(1)} disabled={busy}>
            Back
          </button>
        )}
        <button className="action" disabled={busy}>
          {step === 1 ? "Continue" : busy ? "Sending…" : "Send inquiry"}
        </button>
      </div>
    </form>
  );
}
