export const skillRows = [
  {
    direction: "forward",
    items: ["Next.js", "JavaScript", "Full-stack development"],
  },
  {
    direction: "backward",
    items: ["HTML & CSS", "Responsive websites", "Frontend interfaces"],
  },
  {
    direction: "forward",
    items: ["Database management", "Writing & poetry", "Music & sound design"],
  },
  {
    direction: "backward",
    items: ["Filmmaking", "Creative direction", "Digital product creation"],
  },
];

export const skillTags = [...new Set(skillRows.flatMap(({ items }) => items))];
