"use client";

import { useEffect, useState } from "react";

// A rotating cast of good pets for the 404 page, in the spirit of the dogs
// Amazon shows on its error pages. One is picked at random on each visit.
const PETS = [
  {
    src: "/images/homepage/dog-yellow-blank.png",
    name: "Biscuit",
    note: "checked every couch cushion",
  },
  {
    src: "/images/homepage/cat-with-duck.png",
    name: "Miso",
    note: "brought backup, still nothing",
  },
  { src: "/images/base/dog-fur-coat.png", name: "Rufus", note: "dressed for the search party" },
  { src: "/images/base/meevee.png", name: "Meevee", note: "is not impressed by this page" },
];

export default function NotFoundPet() {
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
          <img src={pet.src} alt={pet.name} className="notfound-pet__img" />
        </div>
        <span className="notfound-pet__badge">404</span>
      </div>
      <figcaption className="notfound-pet__caption">
        This is <strong>{pet.name}</strong>, who {pet.note}.
      </figcaption>
    </figure>
  );
}
