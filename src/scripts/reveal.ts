import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const reducedMotion = document.body.classList.contains("reduced-motion");

const revealEls = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

if (reducedMotion || !("IntersectionObserver" in window)) {
  revealEls.forEach((el) => el.classList.add("is-visible"));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
  );
  revealEls.forEach((el) => io.observe(el));
}

if (!reducedMotion) {
  gsap.registerPlugin(ScrollTrigger);

  const heroMark = document.querySelector<HTMLElement>(".hero-mark");
  if (heroMark) {
    gsap.to(heroMark, {
      yPercent: 16,
      ease: "none",
      scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  }

  const line = document.querySelector<HTMLElement>("[data-how-line]");
  const track = document.querySelector<HTMLElement>("[data-how-track]");
  if (line && track) {
    gsap.fromTo(
      line,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: track,
          start: "top 75%",
          end: "bottom 65%",
          scrub: 0.4,
        },
      }
    );
  }

  const counters = document.querySelectorAll<HTMLElement>("[data-count]");
  counters.forEach((el) => {
    const raw = el.textContent?.trim() ?? "";
    const match = raw.match(/^(\d+)(.*)$/);
    if (!match) return;

    const target = parseInt(match[1], 10);
    const suffix = match[2];
    const counter = { value: 0 };

    ScrollTrigger.create({
      trigger: el,
      start: "top 85%",
      once: true,
      onEnter: () => {
        gsap.to(counter, {
          value: target,
          duration: 1.4,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = `${Math.round(counter.value)}${suffix}`;
          },
        });
      },
    });
  });
}
