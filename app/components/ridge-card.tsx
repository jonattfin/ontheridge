import type { Ridge } from "../data/ridges";
import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "./icons";

type RidgeCardProps = {
  ridge: Ridge;
  index: number;
};

export function RidgeCard({ ridge, index }: RidgeCardProps) {
  return (
    <Link className="ridge-card" href={`/ridges/${ridge.slug}`} aria-label={`View details about ${ridge.name}`}>
      <article>
        <div className="card-image">
          <Image
            src={ridge.image}
            alt={`Mountain landscape representing ${ridge.name}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
          />
          <div className="card-top">
            <span className="card-index">{String(index + 1).padStart(2, "0")}</span>
            {ridge.grade !== "Negradat" && (
              <span className={`grade grade-${ridge.grade.toLowerCase()}`}>Grade {ridge.grade}</span>
            )}
            {ridge.name.includes("Colților Gemeni") && <span className="jump-tag">Jump-style</span>}
          </div>
        </div>
        <div className="card-copy">
          <p>{ridge.range}</p>
          <h3>{ridge.name}</h3>
          <div className="card-footer">
            <span>{ridge.kind}</span>
            <span className="card-arrow" aria-hidden="true"><ArrowIcon /></span>
          </div>
        </div>
      </article>
    </Link>
  );
}
