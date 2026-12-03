import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { BookIntroduction } from "@/components/site/BookIntroduction";
import { HistoricalJourney } from "@/components/site/HistoricalJourney";
import { Characters } from "@/components/site/Characters";
import { AboutAuthor } from "@/components/site/AboutAuthor";
import { BookExcerpt } from "@/components/site/BookExcerpt";
import { NovelThemes } from "@/components/site/NovelThemes";
import { BookCTA } from "@/components/site/BookCTA";
import { Contact } from "@/components/site/Contact";
import { BackToTop, Footer } from "@/components/site/Footer";

const title = "Men in the Wild West — A Historical Novel by Ming C. Scott";
const description = "From nineteenth-century China to the American frontier: a historical novel of Chinese and Irish immigrants who built the transcontinental railroad.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "book" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Book",
          name: "Men in the Wild West",
          genre: "Historical Fiction",
          copyrightYear: 2026,
          isbn: "9781963214578",
          publisher: { "@type": "Organization", name: "Collingwood Press" },
          author: { "@type": "Person", name: "Ming C. Scott", nationality: "Chinese-American", jobTitle: "Historical Novelist" },
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <BookIntroduction />
        <HistoricalJourney />
        <Characters />
        <AboutAuthor />
        <BookExcerpt />
        <NovelThemes />
        <BookCTA />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
