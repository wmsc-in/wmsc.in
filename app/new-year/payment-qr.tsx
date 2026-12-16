"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./new-year.module.css";

const UPI_ID = "mithunmohans-1@okicici";
const UPI_URI = "tez://upi/pay?pa=mithunmohans-1@okicici&pn=Mithun%20Mohan&cu=INR";

export default function PaymentQr() {
  const [toast, setToast] = useState("");

  function copyUpiId() {
    const showCopied = () => {
      setToast("UPI ID has been copied.");
      window.setTimeout(() => setToast(""), 4000);
    };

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
      setToast(copied ? "UPI ID has been copied." : `Copy this UPI ID: ${UPI_ID}`);
      window.setTimeout(() => setToast(""), 4000);
    };

    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(UPI_ID).then(showCopied).catch(fallbackCopy);
      return;
    }

    fallbackCopy();
  }

  return (
    <figure className={styles.paymentQr}>
      <a href={UPI_URI} onClick={copyUpiId} aria-label={`Copy ${UPI_ID} and open Google Pay`}>
        <Image src="/wmsc-new-year-gpay-qr.jpg" alt="UPI payment QR code for New Year registration" width={740} height={1028} unoptimized />
        <span className={styles.paymentQrCaption}>Click to copy UPI ID</span>
      </a>
      <p className={styles.paymentToast} role="status" aria-live="polite">{toast}</p>
    </figure>
  );
}
