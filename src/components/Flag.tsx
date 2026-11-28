// Small inline SVG flags for the language switcher. Inline SVG instead of
// emoji, because Windows does not render flag emoji.

export default function Flag({ code, title }: { code: "us" | "br"; title?: string }) {
  const common = {
    width: 21,
    height: 15,
    role: "img" as const,
    "aria-hidden": title ? undefined : true,
    className: "flag-icon",
  };
  if (code === "br") {
    return (
      <svg {...common} viewBox="0 0 21 15">
        {title && <title>{title}</title>}
        <rect width="21" height="15" fill="#009c3b" />
        <path d="M10.5 1.6 19 7.5 10.5 13.4 2 7.5z" fill="#ffdf00" />
        <circle cx="10.5" cy="7.5" r="3.3" fill="#002776" />
        <path d="M7.4 6.7q3.4-.9 6.2.9" stroke="#fff" strokeWidth=".6" fill="none" />
      </svg>
    );
  }
  return (
    <svg {...common} viewBox="0 0 21 15">
      {title && <title>{title}</title>}
      <rect width="21" height="15" fill="#fff" />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => (
        <rect key={i} y={(i * 15) / 13} width="21" height={15 / 13} fill="#b22234" />
      ))}
      <rect width="9" height={(15 / 13) * 7} fill="#3c3b6e" />
    </svg>
  );
}
