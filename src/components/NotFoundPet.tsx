"use client";

import { useEffect, useState } from "react";
import { rich } from "@/lib/rich";
import { useI18n } from "./I18nProvider";

// A rotating cast of good pets for the 404 page, in the spirit of the dogs
// Amazon shows on its error pages. One is picked at random on each visit.
const PETS: { src: string; name: string; key: "biscuit" | "miso" | "rufus" | "meevee" }[] = [
  {
    src: "/images/homepage/dog-yellow-blank.png",
    name: "Biscuit",
    key: "biscuit",
  },
  {
    src: "/images/homepage/cat-with-duck.png",
    name: "Miso",
    key: "miso",
  },
  { src: "/images/base/dog-fur-coat.png", name: "Rufus", key: "rufus" },
  { src: "/images/base/meevee.png", name: "Meevee", key: "meevee" },
];

export default function NotFoundPet() {
  const { t } = useI18n();
  // Start at 0 so server and first client render agree, then pick a random
  // pet after mount so each visit shows a different face.
  const [index, setIndex] = useState(0);
  useEffect(() => {
    // Picked after mount so server and client render the same first frame.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIndex(Math.floor(Math.random() * PETS.length));
  }, []);

  const pet = PETS[index];

  return (
    <figure className="notfound-pet">
      <div className="notfound-pet__stage">
        <div className="notfound-pet__frame">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={pet.src} alt={pet.name} className="notfound-pet__img" />
        </div>
        <span className="notfound-pet__badge">404</span>
      </div>
      <figcaption className="notfound-pet__caption">
        {rich(t.notFound.caption, {
          name: <strong>{pet.name}</strong>,
          note: t.notFound.pets[pet.key],
        })}
      </figcaption>
    </figure>
  );
}
