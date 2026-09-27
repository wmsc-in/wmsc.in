import { notFound } from "next/navigation";
import StructuredData from "../../structured-data";
import { breadcrumbSchema, organizationId, pageSchema, siteUrl } from "../../../lib/seo";
import BlogNavigation from "../blog-navigation";
import styles from "../blog.module.css";

const articles = {
  "thimirthonam-2026": {
    lang: "ml",
    title: "വൈറ്റ്ഫീൽഡ് മലയാളി സോഷ്യൽ ക്ലബ്ബിന്റെ ‘തിമിർത്തോണം 2026’ വർണാഭമായി നടന്നു",
    label: "മലയാളം",
    alternate: "/blog/thimirthonam-2026-english/",
    alternateLabel: "Read in English",
    summary: "ഓണത്തിന്റെ കൂട്ടായ്മ",
    paragraphs: [
      "വൈറ്റ്ഫീൽഡ് മലയാളി സോഷ്യൽ ക്ലബ്ബിന്റെ (WMSC) നേതൃത്വത്തിൽ സംഘടിപ്പിച്ച ഓണാഘോഷം ‘തിമിർത്തോണം 2026’ വൈവിധ്യമാർന്ന പരിപാടികളോടെ വർണാഭമായി നടന്നു. സെപ്റ്റംബർ 20ന് ശബരി വിഹാർ ഓഡിറ്റോറിയത്തിലായിരുന്നു ആഘോഷം.",
      "കന്നമംഗല ഗ്രാമപഞ്ചായത്ത് പ്രസിഡന്റ് എൻ. യെല്ലപ്പ, അബ്ദുൽ ബാദർ, ഇൻസ്റ്റഗ്രാം ഇൻഫ്ലുവൻസർ റംസീൽ മുഹമ്മദ് അലി തുടങ്ങിയവർ ചടങ്ങിൽ പങ്കെടുത്തു.",
      "വിവിധ കലാകാരന്മാർ അവതരിപ്പിച്ച സാംസ്കാരിക പരിപാടികൾ ആഘോഷത്തിന് നിറപ്പകിട്ടേകി. കണ്ണൂർ മെലഡീസിന്റെ ഗാനമേളയും ‘കോമഡി ഉത്സവം’ ഫെയിം പ്രകാശ് പട്ടാമ്പിയുടെ ഹാസ്യപരിപാടിയും ആഘോഷത്തിന് മാറ്റുകൂട്ടി. വിഭവസമൃദ്ധമായ ഓണസദ്യയും വിവിധ ഓണക്കളികളും മത്സരങ്ങളും പരിപാടിയുടെ ഭാഗമായി ഒരുക്കിയിരുന്നു.",
      "ഡബ്ല്യു.എം.എസ്.സി. ഭാരവാഹികളായ ബിപിൻ, മിഥുൻ, റിന്റോ, വൈശാഖ്, രജിലേഷ്, അനിത, അജയ് എന്നിവർ ചടങ്ങിൽ സന്നിഹിതരായിരുന്നു.",
    ],
  },
  "thimirthonam-2026-english": {
    lang: "en",
    title: "Whitefield Malayali Social Club Hosts Colourful ‘Thimirthonam 2026’ Celebrations",
    label: "English",
    alternate: "/blog/thimirthonam-2026/",
    alternateLabel: "മലയാളത്തിൽ വായിക്കുക",
    summary: "Onam, together",
    paragraphs: [
      "Whitefield Malayali Social Club (WMSC) celebrated Onam with ‘Thimirthonam 2026’, featuring a variety of cultural programmes and festivities. The event was held on September 20 at Shabari Vihar Auditorium.",
      "Kannamangala Gram Panchayat President N. Yellappa, Abdul Badar and Instagram influencer Ramseel Mohammed Ali were among those who attended the event.",
      "Cultural performances by various artistes added colour to the celebrations. Highlights included a musical performance by Kannur Melodies and a comedy performance by Prakash Pattambi of ‘Comedy Utsavam’ fame. A traditional Onam sadya, along with Onam games and competitions, formed part of the programme.",
      "WMSC office-bearers Bipin, Mithun, Rinto, Vaishakh, Rajilesh, Anitha and Ajay were also present at the event.",
    ],
  },
  "executive-committee-meeting": {
    lang: "ml",
    title: "വൈറ്റ്ഫീൽഡ് മലയാളി സോഷ്യൽ ക്ലബ് പ്രവർത്തക സമിതി യോഗം സംഘടിപ്പിച്ചു",
    label: "മലയാളം",
    alternate: "/blog/executive-committee-meeting-english/",
    alternateLabel: "Read in English",
    summary: "കൂട്ടായ്മയുടെ\nപുതിയ ചുവട്",
    paragraphs: [
      "വൈറ്റ്ഫീൽഡ് മലയാളി സോഷ്യൽ ക്ലബ്ബിൻ്റെ (WMSC) പ്രവർത്തക സമിതി യോഗം സംഘടിപ്പിച്ചു. വരാനിരിക്കുന്ന ഓണാഘോഷ പരിപാടികളുമായി ബന്ധപ്പെട്ട ഒരുക്കങ്ങളും വിവിധ പരിപാടികളുടെ നടത്തിപ്പും യോഗത്തിൽ വിശദമായി ചർച്ച ചെയ്തു.",
      "വൈറ്റ്ഫീൽഡ് മലയാളി സോഷ്യൽ ക്ലബ് പ്രവർത്തക സമിതി അംഗങ്ങൾക്കൊപ്പം ക്ലബ് അംഗങ്ങളും കുടുംബാംഗങ്ങളും യോഗത്തിൽ പങ്കെടുത്തു. ഓണാഘോഷം കൂടുതൽ വിപുലമായും എല്ലാവരെയും ഉൾക്കൊള്ളുന്ന രീതിയിലും സംഘടിപ്പിക്കുന്നതിനായുള്ള വിവിധ നിർദ്ദേശങ്ങളും ആശയങ്ങളും യോഗത്തിൽ പങ്കുവെച്ചു.",
      "അംഗങ്ങളുടെയും കുടുംബങ്ങളുടെയും സജീവ പങ്കാളിത്തം യോഗത്തിന് കൂടുതൽ ആവേശവും കൂട്ടായ്മയും പകർന്നു. ഓണത്തിൻ്റെ സ്നേഹവും സൗഹൃദവും മലയാളി കൂട്ടായ്മയുടെ ഐക്യവും ഉയർത്തിപ്പിടിക്കുന്ന മികച്ചൊരു ആഘോഷത്തിനായുള്ള ഒരുക്കങ്ങൾക്ക് യോഗം തുടക്കം കുറിച്ചു.",
    ],
  },
  "executive-committee-meeting-english": {
    lang: "en",
    title: "Whitefield Malayali Social Club Holds Executive Committee Meeting",
    label: "English",
    alternate: "/blog/executive-committee-meeting/",
    alternateLabel: "മലയാളത്തിൽ വായിക്കുക",
    summary: "A new step\nfor the community",
    paragraphs: [
      "Whitefield Malayali Social Club (WMSC) held an executive committee meeting to discuss preparations for the upcoming Onam celebrations and the organisation of various programmes.",
      "Club members and families joined the WMSC executive committee members at the meeting. Suggestions and ideas were shared to make the Onam celebrations more extensive and inclusive for everyone.",
      "The active participation of members and families brought added energy and togetherness to the meeting. It marked the beginning of preparations for a celebration that honours the love of Onam, friendship and the unity of the Malayali community.",
    ],
  },
} as const;

export function generateStaticParams() {
  return Object.keys(articles).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const article = articles[params.slug as keyof typeof articles];
  return article ? { title: `${article.title} — WMSC`, description: article.paragraphs[0] } : {};
}

export default function NewsArticlePage({ params }: { params: { slug: string } }) {
  const article = articles[params.slug as keyof typeof articles];
  if (!article) notFound();
  const articleUrl = `${siteUrl}/blog/${params.slug}/`;

  return (
    <main id="top" className={styles.page}>
      <StructuredData data={[
        { ...pageSchema(`/blog/${params.slug}/`, article.title, article.paragraphs[0], article.lang === "ml" ? "ml-IN" : "en-IN"), mainEntity: { "@id": `${articleUrl}#article` } },
        breadcrumbSchema(`/blog/${params.slug}/`, article.title),
        { "@type": "NewsArticle", "@id": `${articleUrl}#article`, headline: article.title, description: article.paragraphs[0], url: articleUrl,
          mainEntityOfPage: { "@id": `${articleUrl}#webpage` }, image: [`${siteUrl}${params.slug.startsWith("executive-") ? "/wmsc-executive-committee-meeting.jpg" : "/wmsc-onam-celebration-2026.jpeg"}`],
          datePublished: params.slug.startsWith("executive-") ? "2026-09-04" : "2026-09-20", dateModified: "2026-09-22",
          author: { "@id": organizationId }, publisher: { "@id": organizationId }, inLanguage: article.lang === "ml" ? "ml-IN" : "en-IN",
          articleSection: "Community news", about: { "@id": organizationId }, isPartOf: { "@id": `${siteUrl}/blog/#webpage` } },
      ]} />
      <div className={styles.announcement}>
        <span>WMSC വാർത്തകൾ</span>
        <p>Community news from Whitefield</p>
        <time dateTime="2026-09-20">20 September 2026</time>
      </div>
      <BlogNavigation />
      <article className={styles.article}>
        <div className={styles.hero}>
          <div className={styles.heroIntro}>
            <div className={styles.articleControls}>
              <a className={styles.backLink} href="/">← Back to WMSC</a>
              <p className={styles.kicker}><span /> {article.label}</p>
              <a className={styles.languageLink} href={article.alternate}>{article.alternateLabel} ↗</a>
            </div>
            <h1 lang={article.lang}>{article.title}</h1>
            <div className={styles.meta}>
              <p><span>Published</span><time dateTime="2026-09-20">20 September 2026</time></p>
              <p><span>Location</span>Whitefield, Bengaluru</p>
            </div>
          </div>
          <p className={styles.heroMark} aria-hidden="true">ഒരുമ</p>
        </div>
        <figure className={styles.leadImage}>
          <img src={params.slug.startsWith("executive-committee") ? "/wmsc-executive-committee-meeting.jpg" : "/wmsc-onam-celebration-2026.jpeg"} alt={params.slug.startsWith("executive-committee") ? "WMSC executive committee members at a meeting" : "WMSC community celebrating Onam"} width="872" height="547" />
          <figcaption><span>{params.slug.startsWith("executive-committee") ? "WMSC executive committee meeting" : "Thimirthonam 2026 · WMSC Onam celebration"}</span><span>Whitefield · Bengaluru</span></figcaption>
        </figure>
        <div className={styles.storyGrid}>
          <aside className={styles.storyAside} aria-label="Article summary">
            <span className={styles.storyNumber}>01</span>
            <p lang={article.lang}>{article.summary.split("\n").map((line) => <span key={line}>{line}<br /></span>)}</p>
          </aside>
          <div className={styles.storyBody} lang={article.lang}>
            {article.paragraphs.map((paragraph, index) => <p className={index === 0 ? styles.lede : undefined} key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
      </article>
      <section className={styles.newsIndex} aria-labelledby="related-news-title">
        <p className={styles.kicker}><span /> WMSC News</p>
        <h2 id="related-news-title">Stories from the community</h2>
        <div className={styles.newsCards}>
          <a className={styles.newsCard} href="/blog/thimirthonam-2026/"><span>20 September 2026 · മലയാളം</span><h3>വൈറ്റ്ഫീൽഡ് മലയാളി സോഷ്യൽ ക്ലബ്ബിന്റെ ‘തിമിർത്തോണം 2026’ വർണാഭമായി നടന്നു</h3><b>Read story ↗</b></a>
          <a className={styles.newsCard} href="/blog/thimirthonam-2026-english/"><span>20 September 2026 · English</span><h3>Whitefield Malayali Social Club Hosts Colourful ‘Thimirthonam 2026’ Celebrations</h3><b>Read story ↗</b></a>
          <a className={styles.newsCard} href="/blog/executive-committee-meeting/"><span>04 September 2026 · മലയാളം</span><h3>വൈറ്റ്ഫീൽഡ് മലയാളി സോഷ്യൽ ക്ലബ് പ്രവർത്തക സമിതി യോഗം സംഘടിപ്പിച്ചു</h3><b>Read story ↗</b></a>
        </div>
      </section>
      <footer className={styles.footer}>
        <div className={styles.footerBrand}><img src="/logo.svg" alt="WMSC emblem" /><div><strong>WMSC</strong><p>Whitefield Malayali<br />Social Club</p></div></div>
        <p>Kerala in our hearts.<br />Whitefield at our doorstep.</p>
        <div className={styles.footerLinks}><a href="/">Home</a><a href="/blog/">All news</a><a href="#top">Back to top ↑</a></div>
      </footer>
    </main>
  );
}
