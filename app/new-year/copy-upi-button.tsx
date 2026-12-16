"use client";

import { useState, type ReactNode } from "react";
import styles from "./new-year.module.css";

const UPI_ID = "mithunmohans-1@okicici";

export default function CopyUpiButton({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const [toast, setToast] = useState("");

  function showMessage(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 4000);
  }

  function copyUpiId() {
    const fallbackCopy = () => {
      const field = document.createElement("textarea");
      field.value = UPI_ID;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      const copied = document.execCommand("copy");
      field.remove();
      showMessage(copied ? "UPI ID has been copied." : `Copy this UPI ID: ${UPI_ID}`);
    };

    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(UPI_ID)
        .then(() => showMessage("UPI ID has been copied."))
        .catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  }

  return <>
    <button type="button" className={className} onClick={copyUpiId} aria-label={`Copy UPI ID ${UPI_ID}`}>
      {children}
    </button>
    <span className={styles.paymentToast} role="status" aria-live="polite">{toast}</span>
  </>;
}
