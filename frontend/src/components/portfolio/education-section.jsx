import SectionHeading from "@/components/portfolio/section-heading";
import { Accordion3D, Timeline3D } from "@/components/depth";

const courses = [
  "Sound Design for Filmmaking",
  "Effective Leadership",
  "Foundation Course for Yoga and Common Yoga Protocol",
];

export default function EducationSection() {
  return (
    <section
      id="education"
      className="scroll-mt-12 border-t border-black/10 py-20 sm:py-24"
    >
      <div className="grid gap-14 md:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Education">
            <h2 className="font-serif text-4xl leading-[1.08] font-normal tracking-[-0.045em] text-neutral-950">
              A path of study and practice.
            </h2>
          </SectionHeading>
          <Timeline3D
            events={[
              {
                id: "high-school",
                title: "High School Diploma",
                organization: "Dynagag High School",
                time: "2022",
                status: "done",
              },
              {
                id: "hsc",
                title: "HSC, Science",
                organization: "Ramniranjan Jhunjhunwala College",
                time: "June 2022 – May 2024",
                status: "done",
              },
              {
                id: "bsc-it",
                title: "B.Sc. Information Technology",
                organization:
                  "Ramniranjan Jhunjhunwala College · University of Mumbai",
                time: "July 2024 – April 2028",
                status: "current",
              },
            ]}
          />
        </div>

        <div>
          <SectionHeading eyebrow="Awards & courses">
            <h2 className="font-serif text-4xl leading-[1.08] font-normal tracking-[-0.045em] text-neutral-950">
              Recognition
            </h2>
            <Accordion3D
              items={[
                {
                  id: "poetry-writing",
                  title: "Poetry Writing Competition",
                  content: "1st Prize",
                },
                {
                  id: "self-composed-poetry",
                  title: "Self-Composed Poetry",
                  content: "1st Prize",
                },
              ]}
              defaultOpen={["poetry-writing"]}
            />
          </SectionHeading>
          <Accordion3D
            items={courses.map((course, index) => ({
              id: `course-${String(index + 1).padStart(2, "0")}`,
              title: `Course ${String(index + 1).padStart(2, "0")}`,
              content: course,
            }))}
            defaultOpen={["course-01"]}
          />
        </div>
      </div>
    </section>
  );
}
