"use client";

import {
  MantineProvider,
  createTheme,
  rem,
  type ButtonProps,
  type MantineColorsTuple,
  type MantineTheme,
} from "@mantine/core";

const electric: MantineColorsTuple = [
  "#eef4ff",
  "#dae8ff",
  "#bfd8ff",
  "#98c0ff",
  "#6ea4f8",
  "#4989ee",
  "#3a73cb",
  "#315ba2",
  "#2a4a82",
  "#233d6b",
];

const neon: MantineColorsTuple = [
  "#f4f8f3",
  "#e7efe5",
  "#d1e1cc",
  "#b7d0b0",
  "#98bc8f",
  "#7ca371",
  "#64865c",
  "#506a4b",
  "#42563e",
  "#374a34",
];

const violetPop: MantineColorsTuple = [
  "#f9f5ff",
  "#f0e8ff",
  "#e3d4ff",
  "#d0b7fc",
  "#ba98f4",
  "#a47ce9",
  "#8c63c8",
  "#734fa3",
  "#603f85",
  "#4f346d",
];

const slate: MantineColorsTuple = [
  "#f8fafc",
  "#f1f5f9",
  "#e2e8f0",
  "#cbd5e1",
  "#94a3b8",
  "#64748b",
  "#475569",
  "#334155",
  "#1e293b",
  "#0f172a",
];

function buttonFlags(props: ButtonProps) {
  const variant = props.variant ?? "filled";
  const color = props.color;
  const cn = props.className;
  const classNames = [
    ...(typeof cn === "string" ? [cn] : []),
    ...(Array.isArray(cn) ? cn.filter((c): c is string => typeof c === "string") : []),
  ];
  const isWaFab = classNames.some((c) => c.includes("wa-floating-btn"));
  const isNavCta = classNames.some((c) => c.includes("tl-nav-cta"));
  const isVioletFilled =
    variant === "filled" &&
    (color === "violetPop" || color === undefined) &&
    !isWaFab;
  const isWhiteFilled = variant === "filled" && color === "white";
  const isDefault = variant === "default";
  return { isWaFab, isNavCta, isVioletFilled, isWhiteFilled, isDefault };
}

function buttonStyles(_theme: MantineTheme, props: ButtonProps) {
  const { isNavCta } = buttonFlags(props);

  return {
    root: {
      fontSize: rem(15.5),
      fontWeight: 600,
      letterSpacing: "-0.015em",
      position: "relative" as const,
      overflow: "hidden" as const,
      transition:
        "transform 0.32s cubic-bezier(0.33, 1.3, 0.64, 1), box-shadow 0.35s ease, filter 0.25s ease, border-color 0.25s ease, background-color 0.25s ease",
      ...(isNavCta && {
        height: rem(32),
        minHeight: rem(32),
        paddingInline: rem(14),
        fontSize: rem(13),
        fontWeight: 500,
        letterSpacing: "0.04em",
        textTransform: "uppercase" as const,
        boxShadow:
          "0 1px 0 rgba(255, 255, 255, 0.22) inset, 0 4px 14px -6px rgba(79, 52, 120, 0.45)",
      }),
    },
    label: {
      position: "relative" as const,
      zIndex: 1,
    },
    inner: { position: "relative" as const, zIndex: 1 },
    section: {
      position: "relative" as const,
      zIndex: 1,
    },
  };
}

const theme = createTheme({
  colors: {
    electric,
    neon,
    violetPop,
    slate,
  },
  primaryColor: "violetPop",
  fontFamily: "var(--font-manrope), system-ui, sans-serif",
  headings: {
    fontFamily: "var(--font-cormorant), Georgia, serif",
    fontWeight: "900",
    sizes: {
      h1: { fontSize: rem(54), lineHeight: "1.0" },
      h2: { fontSize: rem(40), lineHeight: "1.06" },
      h3: { fontSize: rem(29), lineHeight: "1.14" },
    },
  },
  defaultRadius: "md",
  components: {
    Title: {
      defaultProps: { fw: 900 },
      styles: {
        root: {
          letterSpacing: "-0.03em",
          WebkitFontSmoothing: "antialiased",
          WebkitTextStroke: "0.36px currentColor",
        },
      },
    },
    Button: {
      defaultProps: {
        radius: "xl",
        size: "md",
      },
      classNames: (_theme: MantineTheme, props: ButtonProps) => {
        const { isVioletFilled, isWhiteFilled, isDefault } = buttonFlags(props);
        return {
          root: [
            "tl-btn",
            isVioletFilled ? "tl-btn-violet" : "",
            isWhiteFilled ? "tl-btn-white" : "",
            isDefault ? "tl-btn-default" : "",
          ]
            .filter(Boolean)
            .join(" "),
        };
      },
      styles: buttonStyles,
    },
    Paper: {
      defaultProps: {
        radius: "lg",
        shadow: "md",
        withBorder: true,
      },
    },
    Accordion: {
      defaultProps: {
        variant: "default",
        radius: "sm",
      },
    },
  },
});

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MantineProvider theme={theme} defaultColorScheme="light">
      {children}
    </MantineProvider>
  );
}
