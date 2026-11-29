export default function SectionHeading({ eyebrow, children }) {
  return (
    <>
      <p className="mb-5 font-serif text-base text-neutral-500 italic">{eyebrow}</p>
      {children}
    </>
  );
}
