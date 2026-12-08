import { Header } from "./Header";
import { Footer } from "./Footer";
import styles from "./PublicPage.module.css";

/* قالب صفحه‌های عمومی (قوانین، حریم خصوصی، بازگشت وجه، پشتیبانی).
   همان هدر و فوتر لندینگ، با یک ستون متن خوانا. */

export function PublicPage({
  title,
  lead,
  updated,
  children,
}: {
  title: string;
  lead?: string;
  updated?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main className={styles.page}>
        <article className={styles.article}>
          <header className={styles.head}>
            <h1 className={styles.title}>{title}</h1>
            {lead ? <p className={styles.lead}>{lead}</p> : null}
            {updated ? <p className={styles.updated}>{updated}</p> : null}
          </header>

          <div className={styles.body}>{children}</div>
        </article>
      </main>
      <Footer />
    </>
  );
}
