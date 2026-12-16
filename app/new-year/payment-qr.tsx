"use client";

import Image from "next/image";
import styles from "./new-year.module.css";
import CopyUpiButton from "./copy-upi-button";

export default function PaymentQr() {
  return (
    <figure className={styles.paymentQr}>
      <CopyUpiButton className={styles.paymentQrAction}>
        <Image src="/wmsc-new-year-gpay-qr.jpg" alt="UPI payment QR code for New Year registration" width={740} height={1028} unoptimized />
        <span className={styles.paymentQrCaption}>Click to copy UPI ID</span>
      </CopyUpiButton>
    </figure>
  );
}
