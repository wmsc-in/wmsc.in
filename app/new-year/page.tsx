import styles from "./new-year.module.css";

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
  title: "New Year Get-Together 2027 | WMSC",
  description: "Celebrate the New Year with WMSC families at Ankit Vista Resort on January 9, 2027.",
};

export default function NewYearPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <a href="/" className={styles.brand}>WMSC <span>Whitefield Malayali Social Club</span></a>
        <a href="/">← Back to WMSC</a>
      </header>
      <section className={styles.hero}>
        <p className={styles.eyebrow}>A celebration for the whole family</p>
        <h1>Welcome the New Year, <em>together.</em></h1>
        <p className={styles.intro}>Join your WMSC friends and family for a full day of games, good food, culture and celebration at Ankit Vista Resort.</p>
        <div className={styles.details}><span>JANUARY 9, 2027</span><span>ANKIT VISTA RESORT</span></div>
      </section>
      <section className={styles.content}>
        <div>
          <p className={styles.eyebrow}>The day at a glance</p>
          <h2>Easy moments.<br />Great company.</h2>
          <ol className={styles.agenda}>
            {agenda.map(([time, activity]) => <li key={time}><time>{time}</time><span>{activity}</span></li>)}
          </ol>
        </div>
        <aside className={styles.card}>
          <p className={styles.eyebrow}>Event charges</p>
          <h2>Come as a family</h2>
          <dl>
            <div><dt>Adults <small>(above 12 years)</small></dt><dd>₹3,100</dd></div>
            <div><dt>Kids <small>(6–12 years)</small></dt><dd>₹1,600</dd></div>
            <div><dt>Infants <small>(0–6 years)</small></dt><dd>Free</dd></div>
          </dl>
          <p className={styles.notice}>Rooms are limited and will be booked on a first come, first payment basis.</p>
          <p className={styles.contact}>For booking details, please connect with the WMSC team.</p>
        </aside>
      </section>
      <footer className={styles.footer}>WMSC · Kerala in our hearts, Whitefield at our doorstep.</footer>
    </main>
  );
}
