"use client";

import { useState } from "react";
import StructuredData from "../structured-data";
import { pageMetadata, pageSchema, breadcrumbSchema, organizationId, siteUrl } from "../../lib/seo";
import { REGISTRATION_FORM_URL as joinUrl } from "../../lib/registration";
import BlogNavigation from "./blog-navigation";
import styles from "./blog.module.css";

const title = "വൈറ്റ്ഫീൽഡ് മലയാളി സോഷ്യൽ ക്ലബ്ബിന്റെ ‘തിമിർത്തോണം 2026’ വർണാഭമായി നടന്നു";
const englishTitle = "Whitefield Malayali Social Club Hosts Colourful ‘Thimirthonam 2026’ Celebrations";
const description = "വൈറ്റ്ഫീൽഡ് മലയാളി സോഷ്യൽ ക്ലബ്ബിന്റെ നേതൃത്വത്തിൽ സംഘടിപ്പിച്ച ഓണാഘോഷം ‘തിമിർത്തോണം 2026’ വൈവിധ്യമാർന്ന പരിപാടികളോടെ വർണാഭമായി നടന്നു.";

export const dynamic = "force-static";

export const metadata = pageMetadata({ title: `${title} — WMSC`, description, path: "/blog/", image: "/wmsc-onam-celebration-2026.jpeg", imageAlt: "WMSC community celebrating Onam", locale: "ml_IN", article: true });

export default function BlogPage() {
  const [language, setLanguage] = useState<"ml" | "en">("ml");
  const isMalayalam = language === "ml";

  return (
    <main id="top" className={styles.page}>
      <StructuredData data={[
        { ...pageSchema("/blog/", title, description, "ml-IN"), mainEntity: { "@id": `${siteUrl}/blog/#article` } },
        breadcrumbSchema("/blog/", "WMSC News"),
        { "@type": "NewsArticle", "@id": `${siteUrl}/blog/#article`, headline: title, description,
          url: `${siteUrl}/blog/`, mainEntityOfPage: { "@id": `${siteUrl}/blog/#webpage` },
          image: [`${siteUrl}/wmsc-onam-celebration-2026.jpeg`], datePublished: "2026-09-20",
          author: { "@id": organizationId }, publisher: { "@id": organizationId },
          inLanguage: "ml-IN", articleSection: "Community news", about: { "@id": organizationId } },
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
              <a className={styles.backLink} href="/"><span aria-hidden="true">←</span> Back to WMSC</a>
              <p className={styles.kicker}><span /> News</p>
              <div className={styles.languageSwitcher} role="group" aria-label="Choose news language">
                <span>Read in</span>
                <button type="button" className={isMalayalam ? styles.activeLanguage : ""} aria-pressed={isMalayalam} onClick={() => setLanguage("ml")}>മലയാളം</button>
                <button type="button" className={!isMalayalam ? styles.activeLanguage : ""} aria-pressed={!isMalayalam} onClick={() => setLanguage("en")}>English</button>
              </div>
            </div>
            <h1 lang={isMalayalam ? "ml" : "en"}>{isMalayalam ? title : englishTitle}</h1>
            <div className={styles.meta}>
              <p><span>Published</span><time dateTime="2026-09-20">20 September 2026</time></p>
              <p><span>Location</span>Whitefield, Bengaluru</p>
            </div>
          </div>

          <p className={styles.heroMark} aria-hidden="true">ഒരുമ</p>
        </div>

        <figure className={styles.leadImage}>
          <img
            src="/wmsc-onam-celebration-2026.jpeg"
            alt="WMSC community celebrating Onam"
            width="872"
            height="547"
          />
          <figcaption>
            <span>Thimirthonam 2026 · WMSC Onam celebration</span>
            <span>Whitefield · Bengaluru</span>
          </figcaption>
        </figure>

        <div className={styles.storyGrid}>
          <aside className={styles.storyAside} aria-label="Article summary">
            <span className={styles.storyNumber}>01</span>
            <p lang={isMalayalam ? "ml" : "en"}>{isMalayalam ? <>ഓണത്തിന്റെ<br />കൂട്ടായ്മ</> : <>Onam,<br />together</>}</p>
          </aside>

          <div className={styles.storyBody} lang={isMalayalam ? "ml" : "en"}>
            {isMalayalam ? <>
              <p className={styles.lede}>വൈറ്റ്ഫീൽഡ് മലയാളി സോഷ്യൽ ക്ലബ്ബിന്റെ (WMSC) നേതൃത്വത്തിൽ സംഘടിപ്പിച്ച ഓണാഘോഷം ‘തിമിർത്തോണം 2026’ വൈവിധ്യമാർന്ന പരിപാടികളോടെ വർണാഭമായി നടന്നു. സെപ്റ്റംബർ 20ന് ശബരി വിഹാർ ഓഡിറ്റോറിയത്തിലായിരുന്നു ആഘോഷം.</p>
              <p>കന്നമംഗല ഗ്രാമപഞ്ചായത്ത് പ്രസിഡന്റ് എൻ. യെല്ലപ്പ, അബ്ദുൽ ബാദർ, ഇൻസ്റ്റഗ്രാം ഇൻഫ്ലുവൻസർ റംസീൽ മുഹമ്മദ് അലി തുടങ്ങിയവർ ചടങ്ങിൽ പങ്കെടുത്തു.</p>
              <p>വിവിധ കലാകാരന്മാർ അവതരിപ്പിച്ച സാംസ്കാരിക പരിപാടികൾ ആഘോഷത്തിന് നിറപ്പകിട്ടേകി. കണ്ണൂർ മെലഡീസിന്റെ ഗാനമേളയും ‘കോമഡി ഉത്സവം’ ഫെയിം പ്രകാശ് പട്ടാമ്പിയുടെ ഹാസ്യപരിപാടിയും ആഘോഷത്തിന് മാറ്റുകൂട്ടി. വിഭവസമൃദ്ധമായ ഓണസദ്യയും വിവിധ ഓണക്കളികളും മത്സരങ്ങളും പരിപാടിയുടെ ഭാഗമായി ഒരുക്കിയിരുന്നു.</p>
              <p>ഡബ്ല്യു.എം.എസ്.സി. ഭാരവാഹികളായ ബിപിൻ, മിഥുൻ, റിന്റോ, വൈശാഖ്, രജിലേഷ്, അനിത, അജയ് എന്നിവർ ചടങ്ങിൽ സന്നിഹിതരായിരുന്നു.</p>
            </> : <>
              <p className={styles.lede}>Whitefield Malayali Social Club (WMSC) celebrated Onam with ‘Thimirthonam 2026’, featuring a variety of cultural programmes and festivities. The event was held on September 20 at Shabari Vihar Auditorium.</p>
              <p>Kannamangala Gram Panchayat President N. Yellappa, Abdul Badar and Instagram influencer Ramseel Mohammed Ali were among those who attended the event.</p>
              <p>Cultural performances by various artistes added colour to the celebrations. Highlights included a musical performance by Kannur Melodies and a comedy performance by Prakash Pattambi of ‘Comedy Utsavam’ fame. A traditional Onam sadya, along with Onam games and competitions, formed part of the programme.</p>
              <p>WMSC office-bearers Bipin, Mithun, Rinto, Vaishakh, Rajilesh, Anitha and Ajay were also present at the event.</p>
            </>}

          </div>
        </div>
      </article>

      <section className={styles.newsIndex} aria-labelledby="news-index-title">
        <p className={styles.kicker}><span /> WMSC News</p>
        <h2 id="news-index-title">Stories from the community</h2>
        <div className={styles.newsCards}>
          <a className={styles.newsCard} href="/blog/thimirthonam-2026/"><span>20 September 2026 · മലയാളം</span><h3>വൈറ്റ്ഫീൽഡ് മലയാളി സോഷ്യൽ ക്ലബ്ബിന്റെ ‘തിമിർത്തോണം 2026’ വർണാഭമായി നടന്നു</h3><b>Read story ↗</b></a>
          <a className={styles.newsCard} href="/blog/thimirthonam-2026-english/"><span>20 September 2026 · English</span><h3>Whitefield Malayali Social Club Hosts Colourful ‘Thimirthonam 2026’ Celebrations</h3><b>Read story ↗</b></a>
          <a className={styles.newsCard} href="/blog/executive-committee-meeting/"><span>04 September 2026 · മലയാളം</span><h3>വൈറ്റ്ഫീൽഡ് മലയാളി സോഷ്യൽ ക്ലബ് പ്രവർത്തക സമിതി യോഗം സംഘടിപ്പിച്ചു</h3><b>Read story ↗</b></a>
        </div>
      </section>

      <section className={styles.communityNote} aria-label="Join WMSC">
        <p lang="ml">കൂടെ കൂടാം</p>
        <div>
          <h2>Community begins by showing up.</h2>
          <a href={joinUrl}>Join WMSC <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerBrand}>
          <img src="/logo.svg" alt="WMSC emblem" />
          <div><strong>WMSC</strong><p>Whitefield Malayali<br />Social Club</p></div>
        </div>
        <p>Kerala in our hearts.<br />Whitefield at our doorstep.</p>
        <div className={styles.footerLinks}>
          <a href="/">Home</a>
          <a href="/onam/">Onam 1.0</a>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
