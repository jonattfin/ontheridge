import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Brand } from "../../components/brand";
import { Footer } from "../../components/footer";
import { ArrowIcon } from "../../components/icons";
import { RidgeCard } from "../../components/ridge-card";
import { ThemeToggle } from "../../components/theme-toggle";
import { ridges } from "../../data/ridges";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return ridges.map((ridge) => ({ slug: ridge.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const ridge = ridges.find((item) => item.slug === slug);

  return ridge
    ? { title: `${ridge.name} | On the Ridge`, description: ridge.description }
    : { title: "Ridge not found | On the Ridge" };
}

async function RidgeArticle({ params }: PageProps) {
  const { slug } = await params;
  const ridge = ridges.find((item) => item.slug === slug);

  if (!ridge) {
    notFound();
  }

  const rangeRidges = ridges.filter(
    (item) => item.range === ridge.range && item.slug !== ridge.slug,
  );

  return (
    <article className="ridge-detail">
      <div className="detail-image">
        <Image
          src={ridge.image}
          alt={`Mountain landscape at ${ridge.name}`}
          fill
          sizes="100vw"
          priority
        />
        <div className="detail-image-shade" />
        <div className="detail-heading">
          <Link className="back-link" href="/#muchii">
            <span aria-hidden="true"><ArrowIcon /></span>
            Back to all ridges
          </Link>
          <p>{ridge.range} / {ridge.kind}</p>
          <h1>{ridge.name}</h1>
        </div>
      </div>

      <div className="detail-content">
        <aside className="detail-facts">
          <div>
            <span>Mountain range</span>
            <Link
              className="detail-filter-link"
              href={`/?range=${encodeURIComponent(ridge.range)}#muchii`}
            >
              {ridge.range}
            </Link>
          </div>
          <div>
            <span>Route grade</span>
            <Link
              className="detail-filter-link"
              href={`/?grade=${encodeURIComponent(ridge.grade)}#muchii`}
            >
              {ridge.grade === "Negradat" ? "Ungraded" : `Grade ${ridge.grade}`}
            </Link>
          </div>
          <div>
            <span>Route type</span>
            <strong>Ridge traverse</strong>
          </div>
        </aside>

        <div className="detail-copy">
          <p className="section-kicker">About this ridge</p>
          <h2>A line worth following.</h2>
          <p>{ridge.description}</p>
          <p>
            Conditions in the mountains can change quickly. Plan the approach,
            check the weather and carry the appropriate equipment before heading out.
          </p>
        </div>
      </div>

      {rangeRidges.length > 0 && (
        <section className="related-ridges">
          <header>
            <p className="section-kicker">More in this mountain range</p>
            <h2>Other {ridge.range} ridges</h2>
          </header>
          <div className="ridge-grid related-grid">
            {rangeRidges.slice(0, 3).map((relatedRidge, index) => (
              <RidgeCard
                key={relatedRidge.name}
                ridge={relatedRidge}
                index={index}
              />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

export default function RidgeDetailPage({ params }: PageProps) {
  return (
    <main>
      <header className="detail-header">
        <nav className="nav" aria-label="Main navigation">
          <Brand />
          <div className="nav-links">
            <Link href="/#muchii">Ridges</Link>
            <Link href="/#despre">About the project</Link>
          </div>
          <ThemeToggle />
        </nav>
      </header>
      <Suspense fallback={<div className="detail-loading">Loading ridge...</div>}>
        <RidgeArticle params={params} />
      </Suspense>
      <Footer />
    </main>
  );
}
