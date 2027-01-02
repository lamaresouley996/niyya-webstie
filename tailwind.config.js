/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./script.js"],
  theme: {
    extend: {
      colors: {
        surface: "#F5F2EA",
        "on-surface": "#141416",
        "surface-container": "#FFFFFF",
        "surface-container-high": "#ECE8DC",
        "on-surface-variant": "#585862",
        "outline-variant": "#E4DFD2",
        outline: "#C8C2B4",
        primary: "#141416",
        "on-primary": "#F5F2EA",
        "accent-lime": "#D2F83D",
        "on-accent-lime": "#141416",
        "signal-red": "#C92A1C",
        "pastel-lavender": "#E5DBFF",
        "on-pastel-lavender": "#1E1733",
        "pastel-peach": "#FFD9CC",
        "on-pastel-peach": "#33170F",
        "pastel-sky": "#D6E7FF",
        "on-pastel-sky": "#102038",
        "pastel-amber": "#FFE7A3",
        "on-pastel-amber": "#2E2005",
        "domain-career": "#141416",
        "domain-deen": "#15803D",
        "domain-school": "#2563EB",
        "domain-personal": "#D97706"
      },
      borderRadius: {
        none: "0px",
        sm: "6px",
        DEFAULT: "8px",
        md: "10px",
        lg: "14px",
        full: "9999px"
      },
      spacing: {
        xs: "4px",
        sm: "8px",
        md: "16px",
        lg: "24px",
        xl: "32px",
        "2xl": "48px"
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', "sans-serif"],
        headline: ['"Plus Jakarta Sans"', "sans-serif"],
        title: ['"Inter"', "sans-serif"],
        body: ['"Inter"', "sans-serif"],
        label: ['"Inter"', "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"]
      },
      fontSize: {
        "display-lg": ["36px", { lineHeight: "40px", letterSpacing: "-0.9px", fontWeight: "600" }],
        "display-lg-mobile": ["28px", { lineHeight: "32px", letterSpacing: "-0.6px", fontWeight: "600" }],
        "headline-lg": ["24px", { lineHeight: "28px", letterSpacing: "-0.4px", fontWeight: "600" }],
        "headline-md": ["16px", { lineHeight: "22px", letterSpacing: "-0.2px", fontWeight: "600" }],
        "title-md": ["14px", { lineHeight: "20px", letterSpacing: "-0.1px", fontWeight: "500" }],
        "body-md": ["14px", { lineHeight: "20px", letterSpacing: "0px", fontWeight: "400" }],
        "body-sm": ["13px", { lineHeight: "18px", letterSpacing: "0px", fontWeight: "400" }],
        "label-lg": ["13px", { lineHeight: "16px", letterSpacing: "0px", fontWeight: "500" }],
        "label-sm": ["12px", { lineHeight: "14px", letterSpacing: "0.5px", fontWeight: "500" }],
        "mono-lg": ["14px", { lineHeight: "20px", letterSpacing: "0.3px", fontWeight: "500" }],
        "mono-md": ["12px", { lineHeight: "16px", letterSpacing: "0.2px", fontWeight: "400" }],
        "mono-sm": ["12px", { lineHeight: "14px", letterSpacing: "0.2px", fontWeight: "400" }]
      },
      transitionDuration: {
        "state-change": "120ms"
      },
      transitionDelay: {
        "state-change": "0ms"
      },
      transitionTimingFunction: {
        "state-change": "ease-out"
      }
    }
  }
};
