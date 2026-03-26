import { Heart, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const PHOTO =
  "/assets/uploads/image-019d2425-309e-733c-8bc3-1566864d29dc-1.jpg";

function getNextBirthday(): Date {
  const now = new Date();
  const year = now.getFullYear();
  const next = new Date(year, 3, 10); // April 10 this year
  if (now >= next) {
    next.setFullYear(year + 1);
  }
  return next;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(): TimeLeft {
  const diff = getNextBirthday().getTime() - new Date().getTime();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

export default function App() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [heartPop, setHeartPop] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Countdown", href: "#countdown" },
  ];

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  const handleHeartClick = () => {
    setHeartPop(true);
    setTimeout(() => setHeartPop(false), 600);
  };

  return (
    <div className="min-h-screen bg-cream-50 font-sans">
      {/* HEADER */}
      <header
        className="sticky top-0 z-50 bg-cream-100 border-b border-blush-200 shadow-xs"
        data-ocid="header.section"
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 bg-blush-500 text-white flex items-center justify-center text-sm font-serif font-bold rounded"
              aria-label="S monogram"
            >
              S
            </div>
            <span className="font-serif text-lg font-semibold text-foreground tracking-wide">
              Sumit&apos;s Special Day
            </span>
          </div>

          <nav
            className="hidden md:flex items-center gap-8"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className="text-sm text-foreground/70 hover:text-blush-500 transition-colors font-sans tracking-wide"
                data-ocid={`nav.${link.label.toLowerCase()}.link`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            className="md:hidden p-2 text-foreground/70 hover:text-blush-500 transition-colors"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            data-ocid="nav.mobile_toggle.button"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden bg-cream-100 border-t border-blush-200 px-6 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className="text-sm text-left text-foreground/70 hover:text-blush-500 transition-colors"
                data-ocid={`nav.${link.label.toLowerCase()}.link`}
              >
                {link.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* HERO */}
      <section
        id="home"
        className="bg-cream-200 relative overflow-hidden min-h-[92vh] flex items-center"
        data-ocid="hero.section"
      >
        <div className="botanical-bg" aria-hidden="true" />

        <div className="max-w-6xl mx-auto px-6 py-16 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-8 relative z-10">
            <div>
              <p className="text-blush-500 text-sm tracking-[0.25em] uppercase font-sans mb-3 font-medium">
                ✦ Happy Birthday ✦
              </p>
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.05] tracking-tight uppercase">
                HAPPY
                <br />
                <span className="text-blush-500">BIRTHDAY,</span>
                <br />
                SUMIT!
              </h1>
              <p className="mt-6 text-foreground/60 text-lg font-sans leading-relaxed">
                Counting down to your special day
                <span className="text-blush-400 ml-1">♥</span>
              </p>
            </div>

            <div
              id="countdown"
              className="grid grid-cols-4 gap-3"
              data-ocid="countdown.section"
            >
              {[
                { label: "Days", value: timeLeft.days },
                { label: "Hours", value: timeLeft.hours },
                { label: "Minutes", value: timeLeft.minutes },
                { label: "Seconds", value: timeLeft.seconds },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-white/70 backdrop-blur-sm rounded-lg border border-blush-200 p-3 text-center shadow-card"
                >
                  <div className="font-serif text-4xl md:text-5xl font-bold text-blush-500 leading-none">
                    {pad(item.value)}
                  </div>
                  <div className="text-foreground/50 text-xs tracking-widest uppercase mt-2 font-sans">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center relative z-10">
            <div className="relative w-full max-w-sm">
              <div
                className="absolute inset-0 rounded-2xl bg-blush-300/20 blur-3xl scale-110"
                aria-hidden="true"
              />
              <img
                src={PHOTO}
                alt="Sumit"
                className="photo-blend relative w-full h-[480px] object-cover object-top rounded-2xl"
                draggable={false}
              />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-blush-400 py-10 px-6" data-ocid="footer.section">
        <div className="max-w-4xl mx-auto text-center">
          <nav
            className="flex flex-wrap justify-center gap-6 mb-6"
            aria-label="Footer navigation"
          >
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className="text-sm text-white/80 hover:text-white transition-colors font-sans"
                data-ocid={`footer.${link.label.toLowerCase()}.link`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex justify-center gap-3 mb-6" aria-hidden="true">
            {[...Array(5)].map((_, i) => (
              <Heart
                // biome-ignore lint/suspicious/noArrayIndexKey: decorative
                key={i}
                size={i % 2 === 0 ? 18 : 14}
                fill="currentColor"
                className="text-white/70"
              />
            ))}
          </div>

          <p className="text-white/60 text-xs font-sans">
            Made with love for Sumit ♥ Born April 10, 1996
          </p>
          <p className="text-white/40 text-xs mt-2 font-sans">
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white/70 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>

      {/* Floating heart button */}
      <button
        type="button"
        onClick={handleHeartClick}
        className={`fixed bottom-8 right-8 z-50 w-14 h-14 rounded-full bg-white shadow-lg border border-blush-200 flex items-center justify-center transition-transform hover:scale-110 ${
          heartPop ? "scale-125" : ""
        }`}
        aria-label="Send love"
        data-ocid="heart.button"
      >
        <Heart
          size={24}
          fill="currentColor"
          className={`text-blush-400 transition-all ${
            heartPop ? "text-blush-500 scale-125" : ""
          }`}
        />
      </button>
    </div>
  );
}
