import type { CSSProperties, ReactNode } from "react";

const FONT = "Urbanist,sans-serif";

export function ButtonArrow({ stroke }: { stroke: string }) {
  return (
    <svg width="13" height="13" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M4.17 10h11.67M10 4.17L15.83 10 10 15.83"
        stroke={stroke}
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface ActionButtonProps {
  label: string;
  variant?: "primary" | "secondary";
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  fullWidth?: boolean;
  hideArrowOnTiny?: boolean;
  showArrow?: boolean;
  className?: string;
  style?: CSSProperties;
}

export function ActionButton({
  label,
  variant = "primary",
  href,
  target,
  rel,
  onClick,
  fullWidth = false,
  hideArrowOnTiny = false,
  showArrow = true,
  className = "",
  style,
}: ActionButtonProps) {
  const isSecondary = variant === "secondary";

  const sharedStyle: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: fullWidth ? "space-between" : "center",
    gap: 10,
    width: fullWidth ? "100%" : undefined,
    minHeight: 44,
    background: isSecondary ? "var(--c-pill-dark-bg)" : "var(--c-btn-primary-bg)",
    color: isSecondary ? "var(--c-text)" : "var(--c-btn-primary-text)",
    border: isSecondary ? "1px solid var(--c-pill-dark-border)" : "1px solid transparent",
    borderRadius: 8,
    padding: showArrow ? "7px 7px 7px 16px" : "10px 18px",
    fontFamily: FONT,
    fontSize: 14,
    fontWeight: 600,
    lineHeight: 1,
    cursor: "pointer",
    textDecoration: "none",
    flexShrink: 0,
    transition: "opacity 0.2s ease, background 0.2s ease, border-color 0.2s ease",
    ...style,
  };

  const content: ReactNode = (
    <>
      <span style={{ whiteSpace: "nowrap" }}>{label}</span>
      {showArrow && (
        <div
          className={hideArrowOnTiny ? "action-btn-arrow hide-tiny" : "action-btn-arrow"}
          style={{
            width: 28,
            height: 28,
            borderRadius: 6,
            background: isSecondary ? "var(--c-subtle)" : "var(--c-btn-primary-arrow-bg)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <ButtonArrow
            stroke={isSecondary ? "var(--c-btn-ghost-arrow-stroke)" : "var(--c-btn-primary-arrow-stroke)"}
          />
        </div>
      )}
    </>
  );

  const handleEnter = (el: HTMLElement) => {
    if (isSecondary) {
      el.style.background = "var(--c-card2)";
    } else {
      el.style.opacity = "0.85";
    }
  };

  const handleLeave = (el: HTMLElement) => {
    if (isSecondary) {
      el.style.background = "var(--c-pill-dark-bg)";
    } else {
      el.style.opacity = "1";
    }
  };

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className={`nmk-action-btn ${className}`.trim()}
        style={sharedStyle}
        onMouseEnter={e => handleEnter(e.currentTarget)}
        onMouseLeave={e => handleLeave(e.currentTarget)}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`nmk-action-btn ${className}`.trim()}
      style={sharedStyle}
      onMouseEnter={e => handleEnter(e.currentTarget)}
      onMouseLeave={e => handleLeave(e.currentTarget)}
    >
      {content}
    </button>
  );
}
