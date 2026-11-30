import SectionHeading from "@/components/portfolio/section-heading";
import { Bookshelf3D, CardsSection } from "@/components/depth";

const projects = [
  {
    id: "adda",
    category: "Social platform",
    title: "Adda",
    excerpt:
      "A creator-focused social platform project. Development status and feature availability are not specified.",
    author: "Pasi Abhishek",
    href: "https://github.com/pasiabhishek/adda",
  },
  {
    id: "artisthood",
    category: "Creative discovery",
    title: "ArtistHood",
    excerpt:
      "A creative discovery project with booking and social features. Development status and feature availability are not specified.",
    author: "Pasi Abhishek",
    href: "https://github.com/pasiabhishek/ArtistHood",
  },
];

export default function WorkSection() {
  return (
    <section
      id="work"
      className="scroll-mt-12 border-t border-black/10 py-20 sm:py-24"
    >
      <SectionHeading eyebrow="Writing & projects">
        <h2 className="font-serif text-4xl leading-[1.08] font-normal tracking-[-0.045em] text-neutral-950 sm:text-5xl">
          Books and projects.
        </h2>
      </SectionHeading>
      <div className="mt-12 grid gap-[3.5rem]">
        <article className="border-t border-black/15 pt-5">
          <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-neutral-500 uppercase">
            Books
          </p>
          <Bookshelf3D
            books={[
              {
                title: "Lekh by Aazam",
                subtitle: "Paperback · Author: Master Aazam",
                color: "#525252",
                cover: "/books/lekh-by-aazam-book-cover.jpg",
              },
              {
                title: "Raagwaanjyoti: The Light of Melodies",
                subtitle: "Creative publication",
                color: "#171717",
                cover: "/books/raagwaanjyoti-the-light-of-melodies-book-cover.jpg",
              },
            ]}
          />
        </article>

        <article className="border-t border-black/15 pt-5">
          <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-neutral-500 uppercase">
            Projects
          </p>
          <CardsSection items={projects} />
        </article>
      </div>
    </section>
  );
}
