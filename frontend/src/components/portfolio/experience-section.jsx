import SectionHeading from "@/components/portfolio/section-heading";
import { Timeline3D } from "@/components/depth";

const experience = [
  {
    role: "Author",
    place: "Self-employed",
    startYear: 2023,
    startMonth: 4,
    endYear: null,
    endMonth: null,
    detail: "Wrote Lekh by Aazam and Raagwaanjyoti: The Light of Melodies.",
  },
  {
    role: "Web Development Intern",
    place: "InAmigos Foundation",
    startYear: 2026,
    startMonth: 9,
    endYear: 2026,
    endMonth: 9,
    detail:
      "Developed responsive websites and frontend interfaces using HTML, CSS, and JavaScript.",
  },
  {
    role: "Founder",
    place: "Aazamira Production World · Paused",
    startYear: 2024,
    startMonth: 4,
    endYear: 2026,
    endMonth: 10,
    detail:
      "Built a creative platform for music, poetry, and storytelling, contributing to creative direction, project development, and branding.",
  },
  {
    role: "Computer Literacy Trainer",
    place: "Ramniranjan Jhunjhunwala College",
    startYear: 2025,
    startMonth: 10,
    endYear: 2025,
    endMonth: 12,
  },
  {
    role: "Volunteer",
    place: "National Service Scheme",
    startYear: 2024,
    startMonth: 9,
    endYear: 2026,
    endMonth: 4,
  },
];

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const formatDateRange = (startMonth, startYear, endMonth, endYear) => {
  const start = `${monthNames[startMonth - 1]} ${startYear}`;
  if (!endMonth || !endYear) return `${start} – Present`;
  if (startMonth === endMonth && startYear === endYear) {
    return `${start}`;
  }
  return `${start} – ${monthNames[endMonth - 1]} ${endYear}`;
};

const sortedExperience = [...experience].sort(
  (a, b) =>
    a.startYear * 12 +
    a.startMonth -
    (b.startYear * 12 + b.startMonth),
);

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-12 border-t border-black/10 py-20 sm:py-24"
    >
      <SectionHeading eyebrow="Experience">
        <h2 className="mb-10 font-serif text-4xl leading-[1.08] font-normal tracking-[-0.045em] text-neutral-950 sm:text-5xl">
          Work across code, words, and production.
        </h2>
      </SectionHeading>
      <Timeline3D
        events={sortedExperience.map(
          ({
            role,
            place,
            startYear,
            startMonth,
            endYear,
            endMonth,
            detail,
          }) => ({
            id: `${role}-${place}`,
            title: role,
            organization: place,
            time: formatDateRange(startMonth, startYear, endMonth, endYear),
            status: endYear === null ? "current" : "done",
            description: detail,
          }),
        )}
      />
    </section>
  );
}
