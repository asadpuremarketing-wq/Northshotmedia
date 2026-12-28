/** Fades items in as they are scrolled to. Anything already on screen is left alone, so nothing flashes or stays hidden. */
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
    }),
    { rootMargin: '0px 0px -8% 0px' },
  );
  document.querySelectorAll<HTMLElement>('.reveal').forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight) return;
    const i = [...el.parentElement!.children].indexOf(el);
    el.style.setProperty('--delay', `${(i % 5) * 70}ms`);
    el.classList.add('wait');
    io.observe(el);
  });
}
