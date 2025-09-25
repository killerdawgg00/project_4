/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ["class"],
    content: [
      './pages/**/*.{js,jsx}',
      './components/**/*.{js,jsx}',
      './app/**/*.{js,jsx}',
      './src/**/*.{js,jsx}',
    ],
    prefix: "",
    theme: {
      container: {
        center: true,
        padding: "2rem",
        screens: {
          "2xl": "1400px",
        },
      },
      extend: {
        colors: {
          border: "var(--color-border)", /* white with opacity */
          input: "var(--color-input)", /* gray-100 */
          ring: "var(--color-ring)", /* terminal-green */
          background: "var(--color-background)", /* gray-50 */
          foreground: "var(--color-foreground)", /* gray-900 */
          primary: {
            DEFAULT: "var(--color-primary)", /* terminal-green */
            foreground: "var(--color-primary-foreground)", /* gray-900 */
          },
          secondary: {
            DEFAULT: "var(--color-secondary)", /* gray-900 */
            foreground: "var(--color-secondary-foreground)", /* gray-300 */
          },
          destructive: {
            DEFAULT: "var(--color-destructive)", /* red-400 */
            foreground: "var(--color-destructive-foreground)", /* white */
          },
          muted: {
            DEFAULT: "var(--color-muted)", /* gray-100 */
            foreground: "var(--color-muted-foreground)", /* gray-400 */
          },
          accent: {
            DEFAULT: "var(--color-accent)", /* yellow-400 */
            foreground: "var(--color-accent-foreground)", /* gray-900 */
          },
          popover: {
            DEFAULT: "var(--color-popover)", /* white */
            foreground: "var(--color-popover-foreground)", /* gray-900 */
          },
          card: {
            DEFAULT: "var(--color-card)", /* gray-100 */
            foreground: "var(--color-card-foreground)", /* gray-900 */
          },
          success: {
            DEFAULT: "var(--color-success)", /* terminal-green */
            foreground: "var(--color-success-foreground)", /* gray-900 */
          },
          warning: {
            DEFAULT: "var(--color-warning)", /* orange-400 */
            foreground: "var(--color-warning-foreground)", /* gray-900 */
          },
          error: {
            DEFAULT: "var(--color-error)", /* red-400 */
            foreground: "var(--color-error-foreground)", /* white */
          },
          terminal: {
            bg: "var(--color-terminal-bg)", /* github-dark */
            text: "var(--color-terminal-text)", /* gray-300 */
            cursor: "var(--color-terminal-cursor)", /* terminal-green */
            comment: "var(--color-terminal-comment)", /* gray-500 */
          },
          brand: {
            primary: "var(--color-brand-primary)", /* terminal-green */
            secondary: "var(--color-brand-secondary)", /* gray-900 */
            accent: "var(--color-brand-accent)", /* green-600 */
            surface: "var(--color-brand-surface)", /* gray-50 */
            canvas: "var(--color-brand-canvas)", /* github-dark */
          },
        },
        borderRadius: {
          lg: "var(--radius)",
          md: "calc(var(--radius) - 2px)",
          sm: "calc(var(--radius) - 4px)",
        },
        fontFamily: {
          mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Consolas', 'Liberation Mono', 'Menlo', 'monospace'],
          sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
        },
        fontSize: {
          'terminal': ['14px', { lineHeight: '1.5', letterSpacing: '0.025em' }],
          'code': ['13px', { lineHeight: '1.6', letterSpacing: '0.025em' }],
        },
        spacing: {
          '18': '4.5rem',
          '88': '22rem',
        },
        animation: {
          "accordion-down": "accordion-down 0.2s ease-out",
          "accordion-up": "accordion-up 0.2s ease-out",
          "blink": "blink 1.2s infinite",
          "typing": "typing 2s steps(40, end)",
          "pulse-dot": "pulse-dot 2s infinite",
          "fade-in": "fade-in 0.3s ease-out",
          "slide-up": "slide-up 0.4s ease-out",
          "slide-in": "slide-in 0.4s ease-out",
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
          "blink": {
            "0%, 50%": { opacity: "1" },
            "51%, 100%": { opacity: "0.3" },
          },
          "typing": {
            "from": { width: "0" },
            "to": { width: "100%" },
          },
          "pulse-dot": {
            "0%, 100%": { 
              transform: "scale(1)",
              opacity: "1"
            },
            "50%": { 
              transform: "scale(1.1)",
              opacity: "0.7"
            },
          },
          "fade-in": {
            "from": { opacity: "0" },
            "to": { opacity: "1" },
          },
          "slide-up": {
            "from": { 
              transform: "translateY(10px)",
              opacity: "0"
            },
            "to": { 
              transform: "translateY(0)",
              opacity: "1"
            },
          },
          "slide-in": {
            "from": { 
              transform: "translateX(30px)",
              opacity: "0"
            },
            "to": { 
              transform: "translateX(0)",
              opacity: "1"
            },
          },
        },
        backdropBlur: {
          xs: '2px',
        },
        boxShadow: {
          'terminal': '0 4px 12px rgba(0, 255, 65, 0.1)',
          'card': '0 2px 8px rgba(0, 0, 0, 0.1)',
          'subtle': '0 1px 3px rgba(0, 0, 0, 0.2)',
          'glow': '0 0 20px rgba(0, 255, 65, 0.3)',
        },
        transitionTimingFunction: {
          'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
        },
        transitionDuration: {
          '400': '400ms',
        },
      },
    },
    plugins: [
      require("tailwindcss-animate"),
    ],
  }