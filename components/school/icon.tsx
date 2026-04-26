type IconName =
  | "bus"
  | "library"
  | "screen"
  | "trophy"
  | "shield"
  | "document"
  | "notice"
  | "calendar"
  | "phone"
  | "map"
  | "clock";

type IconProps = {
  name: IconName;
  className?: string;
};

export function SchoolIcon({ name, className = "h-6 w-6" }: IconProps) {
  const baseProps = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (name) {
    case "bus":
      return (
        <svg {...baseProps}>
          <path d="M6 4h12a2 2 0 0 1 2 2v8H4V6a2 2 0 0 1 2-2Z" />
          <path d="M4 14h16v3a1 1 0 0 1-1 1h-1" />
          <path d="M5 18H4a1 1 0 0 1-1-1v-3" />
          <circle cx="7.5" cy="18.5" r="1.5" />
          <circle cx="16.5" cy="18.5" r="1.5" />
          <path d="M7 8h4" />
          <path d="M13 8h4" />
        </svg>
      );
    case "library":
      return (
        <svg {...baseProps}>
          <path d="M4 6.5h4V20H4z" />
          <path d="M10 4h4v16h-4z" />
          <path d="M16 7h4v13h-4z" />
        </svg>
      );
    case "screen":
      return (
        <svg {...baseProps}>
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M8 20h8" />
          <path d="M12 16v4" />
        </svg>
      );
    case "trophy":
      return (
        <svg {...baseProps}>
          <path d="M8 4h8v3a4 4 0 0 1-8 0V4Z" />
          <path d="M8 6H5a2 2 0 0 0 2 3" />
          <path d="M16 6h3a2 2 0 0 1-2 3" />
          <path d="M12 11v4" />
          <path d="M9 20h6" />
          <path d="M10 15h4v5h-4z" />
        </svg>
      );
    case "shield":
      return (
        <svg {...baseProps}>
          <path d="M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6l-7-3Z" />
          <path d="m9.5 12 1.5 1.5 3.5-4" />
        </svg>
      );
    case "document":
      return (
        <svg {...baseProps}>
          <path d="M7 3h7l5 5v13H7z" />
          <path d="M14 3v5h5" />
          <path d="M10 13h6" />
          <path d="M10 17h4" />
        </svg>
      );
    case "notice":
      return (
        <svg {...baseProps}>
          <path d="M5 6h14v10H5z" />
          <path d="M8 10h8" />
          <path d="M8 14h5" />
          <path d="M8 20h8" />
        </svg>
      );
    case "calendar":
      return (
        <svg {...baseProps}>
          <rect x="4" y="5" width="16" height="15" rx="2" />
          <path d="M8 3v4" />
          <path d="M16 3v4" />
          <path d="M4 9h16" />
        </svg>
      );
    case "phone":
      return (
        <svg {...baseProps}>
          <path d="M6.5 4.5h3L11 8l-2 2c1.2 2.3 2.7 3.8 5 5l2-2 3.5 1.5v3c0 .8-.7 1.5-1.5 1.5C10.9 19 5 13.1 5 6c0-.8.7-1.5 1.5-1.5Z" />
        </svg>
      );
    case "map":
      return (
        <svg {...baseProps}>
          <path d="M9 18 3 20V6l6-2 6 2 6-2v14l-6 2-6-2Z" />
          <path d="M9 4v14" />
          <path d="M15 6v14" />
        </svg>
      );
    case "clock":
      return (
        <svg {...baseProps}>
          <circle cx="12" cy="12" r="8" />
          <path d="M12 8v5l3 2" />
        </svg>
      );
    default:
      return null;
  }
}
