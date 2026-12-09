const paths: Record<string, string[]> = {
  video: ["M3 6h18v12H3z", "m3 10 4-4M9 10l4-4M15 10l4-4"],
  link: [
    "M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1 1",
    "M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1-1",
  ],
  megaphone: ["M3 11v2a1 1 0 0 0 1 1h3l7 4V6L7 10H4a1 1 0 0 0-1 1Z", "M18 8a5 5 0 0 1 0 8"],
  bolt: ["M13 2 4 14h7l-1 8 9-12h-7l1-8Z"],
  mail: ["M3 6h18v12H3z", "m3 7 9 6 9-6"],
  file: ["M14 3H6v18h12V7l-4-4Z", "M14 3v4h4", "m10 12 5 3-5 3v-6Z"],
};

export function OfferingIcon({ name }: { name: string }) {
  const shapes = paths[name];
  if (!shapes) return null;

  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      {shapes.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

// One per resource. Drawn in the same square, single-weight style as the
// offering icons above so the set reads as one family.
const resourcePaths: Record<string, string[]> = {
  layers: ["m12 3 9 5-9 5-9-5 9-5Z", "m3 12 9 5 9-5", "m3 16 9 5 9-5"],
  terminal: ["M3 4h18v16H3z", "m7 9 3 3-3 3", "M13 15h4"],
  inbox: ["M3 6h18v12H3z", "m3 7 9 6 9-6"],
  route: ["M6 4h6a4 4 0 0 1 0 8H8a4 4 0 0 0 0 8h10", "M4 4h4v4H4z", "M16 16h4v4h-4z"],
  graph: [
    "M6 5h4v4H6z",
    "M14 15h4v4h-4z",
    "M4 15h4v4H4z",
    "M8 9v3h8v3",
    "M8 12H6v3",
  ],
  interview: ["M3 5h18v11H9l-4 4v-4H3z", "M8 10h1", "M12 10h1", "M16 10h1"],
  lecture: ["M3 5h18v11H3z", "m10 8 5 2.5-5 2.5V8Z", "M8 20h8"],
  pitch: [
    "M3 5h18v14H3z",
    "M12 5v14",
    "M9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0",
    "M3 9h3v6H3",
    "M21 9h-3v6h3",
  ],
  tracks: ["M3 3h7v7H3z", "M14 3h7v7h-7z", "M3 14h7v7H3z", "M14 14h7v7h-7z"],
  checklist: [
    "M8 3h8v3H8z",
    "M8 4.5H5V21h14V4.5h-3",
    "m8 12 2 2 3.5-3.5",
    "M8 17h8",
  ],
  // Speech bubble with lines of a story.
  story: ["M4 4h16v12H10l-4 4v-4H4z", "M8 8h8", "M8 12h5"],
  // A paper with a folded corner and lines of text.
  paper: ["M14 3H6v18h12V7l-4-4Z", "M14 3v4h4", "M9 12h6", "M9 16h6"],
  code: ["m8 7-5 5 5 5", "m16 7 5 5-5 5", "m14 4-4 16"],
  cap: ["m12 4 10 5-10 5L2 9l10-5Z", "M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5", "M22 9v6"],
  database: [
    "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3Z",
    "M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6",
    "M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  ],
};

export function ResourceIcon({ name }: { name: string }) {
  const shapes = resourcePaths[name];
  if (!shapes) return null;

  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
    >
      {shapes.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
