// Design tokens ported from agentic-crm-basic-scenario-simulation.html
// All colours are light-mode values (video always renders in light mode)

export const theme = {
  fontSans: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  fontMono: "'SF Mono', 'Fira Code', Menlo, monospace",

  color: {
    bgPrimary: "#ffffff",
    bgSecondary: "#f7f7f5",
    bgTertiary: "#efefec",
    bgInfo: "#E6F1FB",
    bgSuccess: "#EAF3DE",
    bgWarning: "#FAEEDA",
    bgDanger: "#FCEBEB",
    bgSkill: "#EEEDFE",

    textPrimary: "#1a1a1a",
    textSecondary: "#666666",
    textInfo: "#185FA5",
    textSuccess: "#3B6D11",
    textWarning: "#854F0B",
    textDanger: "#A32D2D",
    textSkill: "#534AB7",

    borderTertiary: "rgba(0,0,0,0.12)",
    borderSecondary: "rgba(0,0,0,0.2)",
    borderInfo: "#85B7EB",
    borderSuccess: "#97C459",
    borderWarning: "#FAC775",
  },

  radius: {
    md: 8,
    lg: 12,
    xl: 16,
  },
} as const;

export type BadgeVariant = "super" | "primary" | "sub" | "skill";

export const badgeStyle = (variant: BadgeVariant): React.CSSProperties => {
  const map: Record<BadgeVariant, { bg: string; color: string; border?: string }> = {
    super: { bg: theme.color.bgWarning, color: theme.color.textWarning, border: theme.color.borderWarning },
    primary: { bg: theme.color.bgInfo, color: theme.color.textInfo, border: theme.color.borderInfo },
    sub: { bg: theme.color.bgSuccess, color: theme.color.textSuccess, border: theme.color.borderSuccess },
    skill: { bg: theme.color.bgSkill, color: theme.color.textSkill },
  };
  const s = map[variant];
  return {
    padding: "2px 8px",
    borderRadius: theme.radius.md,
    fontSize: 11,
    fontWeight: 600,
    background: s.bg,
    color: s.color,
    border: s.border ? `0.5px solid ${s.border}` : "none",
    display: "inline-block",
  };
};
