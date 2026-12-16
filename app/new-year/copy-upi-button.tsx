"use client";

import { useState, type ReactNode } from "react";
import styles from "./new-year.module.css";

const UPI_ID = "mithunmohans-1@okicici";

export default function CopyUpiButton({
  children,
  className,
  value = UPI_ID,
  label = "UPI ID",
}: {
  children: ReactNode;
  className?: string;
  value?: string;
  label?: string;
}) {
  const [toast, setToast] = useState("");

  function showMessage(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 4000);
  }

  function copyValue() {
    const fallbackCopy = () => {
      const field = document.createElement("textarea");
      field.value = value;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      const copied = document.execCommand("copy");
      field.remove();
      showMessage(copied ? `${label} has been copied.` : `Copy this ${label}: ${value}`);
    };

    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(value)
        .then(() => showMessage(`${label} has been copied.`))
        .catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  }

  return <span className={styles.copyControl}>
    <button type="button" className={className} onClick={copyValue} aria-label={`Copy ${label}`}>
      {children}
    </button>
    <span className={styles.paymentToast} role="status" aria-live="polite">{toast}</span>
  </span>;
}
