"use client";

import { useMemo, useState, type FormEvent } from "react";
import styles from "./new-year.module.css";

const API_URL = "https://wmsc-form.rajileshpanoli123.workers.dev";

export default function RegistrationForm() {
  const [adults, setAdults] = useState(1);
  const [kids, setKids] = useState(0);
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const total = useMemo(() => adults * 3200 + kids * 1600, [adults, kids]);
  const advance = Math.ceil(total / 2);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("");
    setSubmitting(true);
    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.set("adults", String(adults));
    formData.set("kids", String(kids));
    formData.set("infants", String(Number(formData.get("infants") || 0)));
    formData.set("amount", String(advance));
    try {
      const response = await fetch(API_URL, { method: "POST", body: formData });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.success !== true) {
        throw new Error(result?.error || "We couldn't submit your registration. Please try again.");
      }
      form.reset();
      setAdults(1);
      setKids(0);
      setSubmitted(true);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "We couldn't submit your registration. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) return <div className={styles.formSuccess} role="status" aria-live="polite">
    <h3>Thank you for registering!</h3>
    <p>Your registration has been submitted. The WMSC team will confirm it after verifying your advance payment.</p>
  </div>;

  return <form className={styles.form} onSubmit={handleSubmit}>
    <div className={styles.formGrid}>
      <label>Primary contact / family head name *<input name="name" autoComplete="name" required maxLength={150} /></label>
      <label>Email address *<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
      <label>Mobile number *<input name="mobile" type="tel" autoComplete="tel" required maxLength={40} placeholder="10-digit number" /></label>
      <label>Total adults *<input type="number" min="1" max="100" required value={adults} onFocus={(event) => event.currentTarget.select()} onChange={(event) => setAdults(Number(event.target.value))} /></label>
      <label>Children aged 6–12 *<input type="number" min="0" max="100" required value={kids} onFocus={(event) => event.currentTarget.select()} onChange={(event) => setKids(Number(event.target.value))} /></label>
      <label>Children under 6<input name="infants" type="number" min="0" max="100" defaultValue="0" onFocus={(event) => event.currentTarget.select()} /></label>
    </div>
    <div className={styles.advance}>
      <div><span>Package total</span><strong>₹{total.toLocaleString("en-IN")}</strong></div>
      <div><span>50% advance to pay</span><strong>₹{advance.toLocaleString("en-IN")}</strong></div>
    </div>
    <p className={styles.paymentInstructions}>Pay the advance to WMSC via UPI, then attach a clear payment screenshot. You can optionally enter the UPI transaction reference below.</p>
    <div className={styles.formGrid}>
      <label>UPI transaction reference / ID (optional)<input name="paymentTransactionNumber" maxLength={100} /></label>
      <label>Payment screenshot *<input name="paymentScreenshot" type="file" accept="image/*" required onChange={(event) => {
        const file = event.currentTarget.files?.[0];
        if (file && file.size > 5 * 1024 * 1024) {
          event.currentTarget.value = "";
          setStatus("Please choose an image that is 5 MB or smaller.");
        } else setStatus("");
      }} /><small>Image file, up to 5 MB.</small></label>
    </div>
    <label className={styles.consent}><input type="checkbox" name="confirmation" required /> I confirm these details are correct and understand registration is subject to advance payment verification and confirmation by the WMSC organising team. *</label>
    <button className={styles.submit} type="submit" disabled={submitting}>{submitting ? "Submitting…" : "Submit registration"}</button>
    <p className={styles.formStatus} role="status" aria-live="polite">{status}</p>
    <p className={styles.paymentNotice}>Advance payments are non-refundable because they are paid to the resort. You can transfer your booking if you find a suitable replacement person.</p>
  </form>;
}
