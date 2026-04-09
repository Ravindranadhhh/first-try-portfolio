gsap.registerPlugin(ScrollTrigger);

gsap.from(".hero-text", {
  y: 100,
  opacity: 0,
  duration: 1.5,
  ease: "power4.out"
});

gsap.utils.toArray("section").forEach(section => {
  gsap.from(section, {
    scrollTrigger: {
      trigger: section,
      start: "top 80%",
    },
    y: 100,
    opacity: 0,
    duration: 1
  });
});
