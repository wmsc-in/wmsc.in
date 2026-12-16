"use client";

import Image from "next/image";
import styles from "./new-year.module.css";
import CopyUpiButton from "./copy-upi-button";

export default function PaymentQr() {
  return (
    <figure className={styles.paymentQr}>
      <Image src="/wmsc-new-year-gpay-qr.jpg" alt="UPI payment QR code for New Year registration" width={740} height={1028} unoptimized />
      <div className={styles.paymentQrActions}>
        <CopyUpiButton className={styles.paymentCopyButton} label="UPI ID">Click to copy UPI ID</CopyUpiButton>
        <CopyUpiButton className={styles.paymentCopyButton} value="+91 97442 66163" label="phone number">Click to copy phone number</CopyUpiButton>
      </div>
    </figure>
  );
}
