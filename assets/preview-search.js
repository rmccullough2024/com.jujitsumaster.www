/* Preview only. Catalog suggestions must be reviewed before adding archival claims. */
(() => {
  const search = document.getElementById('mosaic-search');
  if (!search) return;

  const input = search.querySelector('#photo-query');
  const status = search.querySelector('#photo-search-status');
  const clear = search.querySelector('[data-clear-photo-query]');
  const view = search.querySelector('[data-view-photo-results]');
  const gallery = document.querySelector('.fallback .gallery');
  const header = search.parentElement;
  const tidy = value => value.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const words = value => tidy(value).split(/\s+/).filter(Boolean);
  let open, repaint, catalog = [], matched = null;
  let shown = false, plain = false;

  function update() {
    const query = words(input.value);
    matched = query.length
      ? new Set(catalog.flatMap((entry, index) =>
        query.every(word => entry.searchable.includes(word)) ? [index] : []))
      : null;
    const count = matched?.size ?? catalog.length;
    const text = matched ? count ? `${count} ${count === 1 ? 'match' : 'matches'}` : 'No matching photos'
      : `${catalog.length} sample photos`;
    if (status.textContent !== text) status.textContent = text;
    view.hidden = !matched?.size;
    clear.hidden = !input.value;
    for (const [i, button] of [...gallery.children].entries()) {
      button.classList.toggle('is-photo-match', !!matched?.has(i));
      button.classList.toggle('is-photo-muted', !!matched && !matched.has(i));
      button.disabled = !!matched && !matched.has(i);
    }
    repaint();
  }

  function erase() {
    input.value = '';
    update();
    input.focus({preventScroll:true});
  }
  function launch() {
    if (matched?.size) open(matched.values().next().value, input);
  }

  input.addEventListener('input', update);
  input.addEventListener('keydown', event => {
    if (event.key === 'Escape' && input.value) {
      event.preventDefault();
      erase();
    }
    if (event.key === 'Enter' && matched?.size) {
      event.preventDefault();
      launch();
    }
  });
  clear.addEventListener('click', erase);
  view.addEventListener('click', launch);

  window.previewPhotoSearch = {
    connect(photos, openPhoto, redraw) {
      // One entry per unique source. Leave unverified fields null or empty.
      // Future approved archive data can supply year (number), location (public label),
      // tags (strings) and people ({name, instagram?}) against stable photo IDs.
      catalog = photos.map((source, index) => {
        const number = String(index + 1);
        const entry = {
          id: source.split('/').pop().replace(/\.[^.]+$/, ''),
          source,
          title: `Sample photo ${number.padStart(2, '0')}`,
          description: 'DanTor Ryu training demonstration',
          year: null,
          location: null,
          tags: ['JuJitsu', 'jiu jitsu', 'self defense', `sample ${number}`],
          people: [],
        };
        const searchable = [entry.id, entry.title, entry.description, entry.year, entry.location, ...entry.tags,
          ...entry.people.flatMap(person => [person.name, person.instagram])].filter(Boolean).join(' ');
        return {...entry, searchable: words(searchable).join(' ')};
      });
      open = openPhoto;
      repaint = redraw;
      update();
    },
    setLocation(mosaicActive, fallbackActive) {
      const nextShown = mosaicActive || fallbackActive;
      if (plain !== fallbackActive) {
        if (fallbackActive) gallery.before(search);
        else header.append(search);
        plain = fallbackActive;
      }
      if (shown !== nextShown) {
        search.hidden = !nextShown;
        shown = nextShown;
      }
    },
    tileStyle(index) {
      return matched ? matched.has(index) ? 'match' : 'muted' : null;
    },
    galleryOrder() {
      return matched ? [...matched] : null;
    },
  };
})();
