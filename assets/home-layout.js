(function () {
  'use strict';
  const hero = document.querySelector('.view-home .hero');
  const partners = document.querySelector('.view-home .hero-partners');
  const logos = [...partners.querySelectorAll('img')];
  let frame = 0;
  const HEIGHT = 18; // 所有标识的基准高度；字面撑满的标识用 data-optical-scale 略微收小
  function measure() {
    frame = 0;
    if (!hero.getClientRects().length || !logos.every(logo => logo.naturalWidth && logo.naturalHeight)) return;
    logos.forEach(logo => {
      // 只显示图片里的有效图形，去掉原图的留白和相邻标识
      const [left, top, width, height] = logo.dataset.visibleBounds.split(' ').map(Number);
      const scale = HEIGHT * Number(logo.dataset.opticalScale || 1) / height;
      logo.parentElement.style.width = `${width * scale}px`;
      logo.parentElement.style.height = `${height * scale}px`;
      logo.style.width = `${logo.naturalWidth * scale}px`;
      logo.style.height = `${logo.naturalHeight * scale}px`;
      logo.style.transform = `translate(${-left * scale}px, ${-top * scale}px)`;
    });
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(measure); }
  const resize = new ResizeObserver(schedule);
  [hero, partners].forEach(node => resize.observe(node));
  logos.forEach(logo => logo.addEventListener('load', schedule));
  window.addEventListener('resize', schedule, { passive: true });
  document.fonts.ready.then(schedule);
  measure();
})();
