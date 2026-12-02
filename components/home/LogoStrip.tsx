"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";

const clientLogos = [
  {
    name: "UBS",
    src: "https://simpleicons.org/icons/ubs.svg",
    width: 110,
    height: 40,
  },
  {
    name: "Santander",
    src: "https://simpleicons.org/icons/santander.svg",
    width: 160,
    height: 28,
  },
  {
    name: "LOT Polish Airlines",
    src: "https://simpleicons.org/icons/lotpolishairlines.svg",
    width: 114,
    height: 38,
  },
  {
    name: "Orlen",
    src: "https://simpleicons.org/icons/orlen.svg",
    width: 76,
    height: 56,
  },
  {
    name: "inFakt",
    src: "https://simpleicons.org/icons/infakt.svg",
    width: 130,
    height: 34,
  },
  {
    name: "Booksy",
    src: "https://simpleicons.org/icons/booksy.svg",
    width: 140,
    height: 32,
  },
  {
    name: "College Da Vinci",
    src: "https://simpleicons.org/icons/collegiumdavinci.svg",
    width: 120,
    height: 36,
  },
  {
    name: "Żabka",
    src: "https://simpleicons.org/icons/zabka.svg",
    width: 120,
    height: 48,
  },
  {
    name: "Lufthansa",
    src: "https://simpleicons.org/icons/lufthansa.svg",
    width: 150,
    height: 28,
  },
];

export function LogoStrip() {
  return (
    <section
      aria-labelledby="clients-heading"
      className="w-full py-12 lg:py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-8 lg:gap-12 items-center">
          {clientLogos.map((logo, index) => (
            <ScrollReveal key={logo.name} delay={index * 50}>
              <div
                className="flex items-center justify-center opacity-40 hover:opacity-100 transition-opacity duration-300"
                style={{ width: logo.width, height: logo.height }}
              >
                <img
                  alt={logo.name}
                  src={logo.src}
                  style={{ width: logo.width, height: logo.height }}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
