module.exports = {
  content: ["./client/index.html", "./client/src/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{html,js,ts,jsx,tsx}",
    "app/**/*.{ts,tsx}",
    "components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "accentaccent-2": "var(--accentaccent-2)",
        brandprimary: "var(--brandprimary)",
        brandsecondary: "var(--brandsecondary)",
        cta: "var(--cta)",
        dark: "var(--dark)",
        mainblack: "var(--mainblack)",
        neutraldark: "var(--neutraldark)",
        "neutralgrey-1": "var(--neutralgrey-1)",
        "neutralgrey-2": "var(--neutralgrey-2)",
        "neutralgrey-3": "var(--neutralgrey-3)",
        "neutralgrey-4": "var(--neutralgrey-4)",
        "neutraltrue-white": "var(--neutraltrue-white)",
        white: "var(--white)",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      fontFamily: {
        "body-large-bold": "var(--body-large-bold-font-family)",
        "body-normal-bold": "var(--body-normal-bold-font-family)",
        "body-normal-medium": "var(--body-normal-medium-font-family)",
        "body-normal-regular": "var(--body-normal-regular-font-family)",
        "body-small-bold": "var(--body-small-bold-font-family)",
        "body-small-regular": "var(--body-small-regular-font-family)",
        "body-xlarge-bold": "var(--body-xlarge-bold-font-family)",
        "heading-heading-3": "var(--heading-heading-3-font-family)",
        "m3-title-large-emphasized":
          "var(--m3-title-large-emphasized-font-family)",
        sans: [
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
          '"Apple Color Emoji"',
          '"Segoe UI Emoji"',
          '"Segoe UI Symbol"',
          '"Noto Color Emoji"',
        ],
      },
      boxShadow: { "card-shadow": "var(--card-shadow)" },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
    container: { center: true, padding: "2rem", screens: { "2xl": "1400px" } },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
  darkMode: ["class"],
};
