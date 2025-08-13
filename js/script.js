// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Build Table of Contents from H2/H3
(function buildTOC(){
  const toc = document.getElementById('toc-list');
  if(!toc) return;
  const headings = document.querySelectorAll('article h2, article h3');

  const slugify = s => s.toLowerCase().trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');

  headings.forEach(h => {
    if(!h.id) h.id = slugify(h.textContent);
    const a = document.createElement('a');
    a.href = `#${h.id}`;
    a.textContent = h.textContent;
    toc.appendChild(a);
  });

  // Active section highlight
  const links = toc.querySelectorAll('a');
  const map = new Map();
  links.forEach(a => map.set(a.getAttribute('href').slice(1), a));

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if(e.isIntersecting){
        links.forEach(l => l.classList.remove('active'));
        const link = map.get(e.target.id);
        if(link) link.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px', threshold: 0.01 });

  headings.forEach(h => io.observe(h));
})();
