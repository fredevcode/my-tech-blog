import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { CookieBanner } from "@/components/CookieBanner";

export const metadata: Metadata = {
  title: "SOURCE — Understand ideas instantly",
  description: "SOURCE detects and explains complex ideas from videos instantly. Like Shazam, but for ideas.",
  openGraph: {
    title: "SOURCE — Understand ideas instantly",
    description: "Tap. Detect. Understand. The Shazam of ideas.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SOURCE — Understand ideas instantly",
    description: "Tap. Detect. Understand. The Shazam of ideas.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com" rel="preconnect"/>
        <link href="https://fonts.gstatic.com" rel="preconnect" crossOrigin="anonymous"/>
        <script src="https://ajax.googleapis.com/ajax/libs/webfont/1.6.26/webfont.js" type="text/javascript" defer></script>
        <script type="text/javascript" dangerouslySetInnerHTML={{__html: `
          WebFont.load({
            google: {
              families: ["Inter:100,200,300,regular,500,600,700,800,900"]
            }
          });
        `}}></script>
        <script type="text/javascript" dangerouslySetInnerHTML={{__html: `
          // Animation de texte progressif / Progressive Text Display
          class TextProgressiveDisplay {
            constructor(selector) {
              this.element = document.querySelector(selector);
              this.text = this.element?.textContent || '';
              this.init();
            }

            init() {
              if (!this.element) return;

              // Observer pour déclencher l'animation quand l'élément est visible
              const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                  if (entry.isIntersecting) {
                    this.startAnimation();
                    observer.unobserve(entry.target);
                  }
                });
              });

              observer.observe(this.element);
            }

            startAnimation() {
              // Animer l'apparition progressive du texte
              const children = this.element.querySelectorAll('*');
              children.forEach((child, index) => {
                setTimeout(() => {
                  child.style.opacity = '1';
                  child.style.animation = 'fadeIn 0.5s ease-in';
                }, index * 100);
              });
            }
          }

          // Initialiser pour les versions desktop et mobile
          document.addEventListener('DOMContentLoaded', () => {
            new TextProgressiveDisplay('.text-progressive-display.mobile-version');

            // Animation pour les éléments glass-wrapper-arcade
            const glassWrapper = document.querySelector('.glass-wrapper-arcade.glass-wrapper-arcade-thin.anim-fade-speed-1');
            if (glassWrapper) {
              const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                  if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    // Animer les boutons de manière progressive
                    const buttons = entry.target.querySelectorAll('button');
                    buttons.forEach((button, index) => {
                      setTimeout(() => {
                        button.style.opacity = '1';
                        button.style.animation = 'glassFadeIn 0.5s ease-out forwards';
                      }, index * 150);
                    });
                    observer.unobserve(entry.target);
                  }
                });
              });
              observer.observe(glassWrapper);
            }
          });
        `}}></script>
      </head>
      <body className="antialiased">
        <ThemeProvider>
          {children}
        </ThemeProvider>
        <CookieBanner />
      </body>
    </html>
  );
}
