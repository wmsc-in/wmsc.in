import styles from "./new-year.module.css";
import Image from "next/image";
import Link from "next/link";
import RegistrationForm from "./registration-form";

const agenda = [
  ["10:30 am", "Resort check-in"],
  ["11:00 am – 1:00 pm", "Indoor and outdoor games"],
  ["1:00 – 3:00 pm", "Lunch"],
  ["3:00 – 4:30 pm", "Group games"],
  ["4:30 – 5:30 pm", "Snacks"],
  ["5:30 – 6:30 pm", "Swimming"],
  ["7:00 – 9:00 pm", "Cultural programmes and dinner"],
  ["9:00 pm – midnight", "Bonfire and party"],
];

export const metadata = {
  title: "Christmas & New Year Celebrations 2027 | WMSC",
  description: "Celebrate Christmas and the New Year with WMSC at Ankit Vista Green Village Resort on January 9, 2027.",
};

export default function NewYearPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link href="/" className={styles.brand}><Image src="/logo.svg" alt="" width={48} height={48} /> <span>WMSC<small>Whitefield Malayali Social Club</small></span></Link>
        <Link className={styles.back} href="/">← <span>Back to WMSC</span></Link>
      </header>

      <section className={styles.hero} aria-labelledby="event-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>The wait is over!</p>
          <h1 id="event-title">Christmas &amp;<br /><em>New Year</em><span>Celebrations 2027</span></h1>
          <p className={styles.intro}>Together we celebrate, together we create memories. Join the WMSC family for a joyful day at Ankit Vista Green Village Resort, with buffet lunch, dinner, breakfast and evening hi-tea included.</p>
          <div className={styles.eventFacts}><span>✦ &nbsp;09 January 2027</span><span>⌖ &nbsp;Nelamangala</span></div>
          <a className={styles.cta} href="#booking">See event charges <span>↓</span></a>
        </div>
        <figure className={styles.poster}><Image src="/wmsc-new-year-2027-poster.jpeg" alt="WMSC Christmas and New Year Celebrations 2027 poster" width={1170} height={1280} priority unoptimized /><figcaption>Celebrate the season with WMSC</figcaption></figure>
      </section>

      <section className={styles.venue} aria-label="Event venue">
        <span className={styles.venueIcon}>⌖</span><div><p className={styles.eyebrow}>Make a day of it</p><h2>Ankit Vista Green Village Resort</h2><p>Nelamangala · Bengaluru</p></div><span className={styles.venueStar}>✦</span>
      </section>

      <section className={styles.content}>
        <div className={styles.program}>
          <p className={styles.eyebrow}>A full day of festive fun</p>
          <h2>Good times,<br /><em>all together.</em></h2>
          <p className={styles.sectionIntro}>Delicious food, music, games, adventures and a night of celebration with friends and family.</p>
          <ol className={styles.agenda}>{agenda.map(([time, activity]) => <li key={time}><time>{time}</time><span>{activity}</span></li>)}</ol>
        </div>

        <aside className={styles.card} id="booking">
          <p className={styles.eyebrow}>Save your place</p>
          <h2>Come as a family</h2>
          <dl>
            <div><dt>Adults <small>Above 12 years</small></dt><dd>₹3,200</dd></div>
            <div><dt>Kids <small>6–12 years</small></dt><dd>₹1,600</dd></div>
            <div><dt>Infants <small>0–6 years</small></dt><dd>Free</dd></div>
          </dl>
          <p className={styles.notice}>Rooms are limited and will be booked on a first come, first payment basis.</p>
          <div className={styles.payment}><span className={styles.gpay}>G Pay</span><div><small>Pay with Google Pay</small><a href="tez://upi/pay?pa=mithunmohans-1@okicici&amp;pn=Mithun%20Mohan&amp;cu=INR">+91 97442 66163</a></div></div>
          <p className={styles.contact}>For booking help, please connect with the WMSC team.</p>
        </aside>
      </section>
      <section className={styles.registration} aria-labelledby="registration-title">
        <div className={styles.registrationHeading}>
          <p className={styles.eyebrow}>Registration is open · Limited booking</p>
          <h2 id="registration-title">Register your family</h2>
          <p>Complete the details below and submit your 50% advance payment information. Registrations are confirmed by the WMSC organising team after payment verification.</p>
        </div>
        <figure className={styles.paymentQr}>
          <a href="upi://pay?pa=mithunmohans-1@okicici&amp;pn=Mithun%20Mohan&amp;cu=INR" aria-label="Open UPI app to pay Mithun Mohan">
            <Image src="/wmsc-new-year-gpay-qr.jpg" alt="UPI payment QR code for New Year registration" width={740} height={1028} unoptimized />
          </a>
          <figcaption>Click to pay with any UPI app</figcaption>
        </figure>
        <RegistrationForm />
      </section>
      <footer className={styles.footer}><span>WMSC</span><p>Kerala in our hearts, Whitefield at our doorstep.</p><Link href="/">Whitefield Malayali Social Club</Link></footer>
    </main>
  );
}
