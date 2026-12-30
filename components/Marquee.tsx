const items = [
  "Cloud Operations",
  "ServiceNow",
  "SWAT Command",
  "Oracle RAC",
  "AWS",
  "MySQL",
  "MariaDB",
  "Terraform",
  "ITIL",
  "Data Guard",
  "Incident Leadership",
  "Scrum",
];

export function Marquee() {
  const loop = [...items, ...items];

  return (
    <div className="overflow-hidden border-y border-line bg-ink-2 py-4">
      <div className="marquee gap-10">
        {loop.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex items-center gap-10 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-muted"
          >
            {item}
            <span className="h-1.5 w-1.5 bg-lime" />
          </span>
        ))}
      </div>
    </div>
  );
}
