  function createCard(movie) {
    const article = document.createElement('article'); article.className = 'movie-card';
    const open = document.createElement('button'); open.type = 'button'; open.className = 'card-main'; open.setAttribute('aria-label', `View details for ${movie.title}`); open.addEventListener('click', () => openDetails(movie));
    const posterWrap = document.createElement('div'); posterWrap.className = 'poster-wrap'; posterWrap.append(posterImage(movie));
    const top = document.createElement('div'); top.className = 'card-topline';
    if (movie.demo) { const chip = document.createElement('span'); chip.className = 'demo-chip'; chip.textContent = 'DEMO'; top.append(chip); }
    if (movie.vote_average > 0) { const rating = document.createElement('span'); rating.className = 'rating-pill'; rating.textContent = `★ ${movie.vote_average.toFixed(1)}`; top.append(rating); }
    posterWrap.append(top);
    const copy = document.createElement('div'); copy.className = 'card-copy'; const title = document.createElement('p'); title.className = 'card-title'; title.textContent = movie.title;
    const year = document.createElement('p'); year.className = 'card-year'; year.textContent = movie.release_date ? movie.release_date.slice(0, 4) : 'Release date unavailable'; copy.append(title, year); open.append(posterWrap, copy);
    const fav = document.createElement('button'); fav.type = 'button'; fav.className = 'favorite-toggle'; fav.textContent = favorites.has(movie.id) ? '✓' : '+'; fav.setAttribute('aria-pressed', String(favorites.has(movie.id))); fav.setAttribute('aria-label', `${favorites.has(movie.id) ? 'Remove' : 'Add'} ${movie.title} ${favorites.has(movie.id) ? 'from' : 'to'} your list`); fav.addEventListener('click', event => { event.stopPropagation(); toggleFavorite(movie); });
    article.append(open, fav); return article;
  }
  function renderRow(id, movies) { const node = $(id); node.replaceChildren(...movies.map(createCard)); }
  function renderGrid(node, movies) { node.replaceChildren(...movies.map(createCard)); }
  function favoriteList() { return [...favorites].map(id => catalog.get(Number(id))).filter(Boolean); }
  function updateFavoriteCount() { const count = favorites.size; els.favCount.textContent = String(count); els.favCount.setAttribute('aria-label', `${count} saved ${count === 1 ? 'movie' : 'movies'}`); }
  function toggleFavorite(movie) {
    if (favorites.has(movie.id)) favorites.delete(movie.id); else { favorites.add(movie.id); catalog.set(movie.id, movie); }
    writeStorage(FAVORITES_KEY, favoriteList()); updateFavoriteCount(); renderFavorites();
    if (activeDetail && activeDetail.id === movie.id) updateDetailFavorite();
    if (activeView === 'search') runSearch(els.searchInput.value, false);
  }
  function renderFavorites() { const list = favoriteList(); renderGrid(els.favoritesGrid, list); els.favoritesEmpty.hidden = list.length !== 0; }
  function showView(view) {
    activeView = view;
    document.querySelectorAll('.nav-link').forEach(button => { const selected = button.dataset.view === view; button.classList.toggle('is-active', selected); if (selected) button.setAttribute('aria-current', 'page'); else button.removeAttribute('aria-current'); });
    const searching = view === 'search'; els.searchSection.hidden = !searching; els.favoritesView.hidden = view !== 'favorites';
    els.home.hidden = searching || view === 'favorites'; els.popularSection.hidden = els.home.hidden; els.topSection.hidden = els.home.hidden; els.hero.hidden = view === 'favorites' || searching;
    if (view === 'favorites') renderFavorites();
  }
  function setHero(movie) {
    featured = movie; els.heroTitle.textContent = movie.title; els.heroDesc.textContent = movie.overview || 'Discover a story worth settling in for.'; els.heroYear.textContent = movie.release_date ? movie.release_date.slice(0, 4) : (movie.demo ? 'DEMO CATALOG' : 'FEATURED FILM');
    const backdrop = imageUrl(movie.backdrop_path || movie.poster_path, 'w1280'); els.hero.style.setProperty('--hero-image', backdrop ? `url("${backdrop}")` : 'linear-gradient(115deg,#1e242d,#171016)');
    els.heroSave.textContent = favorites.has(movie.id) ? '✓ In my list' : '＋ My list';
  }
  function openDetails(movie) {
    activeDetail = movie; els.detailsTitle.textContent = movie.title; els.detailsOverview.textContent = movie.overview || 'No synopsis is available for this film yet.';
    const year = movie.release_date ? movie.release_date.slice(0, 4) : 'Year unavailable'; const rating = movie.vote_average > 0 ? `★ ${movie.vote_average.toFixed(1)} / 10` : 'Rating unavailable';
    els.detailsMeta.textContent = `${year}  ·  ${rating}${movie.demo ? '  ·  SAMPLE FILM' : ''}  ·  TMDB ID ${movie.id}`;
    const backdrop = imageUrl(movie.backdrop_path || movie.poster_path, 'w1280'); els.detailsBackdrop.style.backgroundImage = backdrop ? `url("${backdrop}")` : 'linear-gradient(135deg,#262933,#15151a)'; updateDetailFavorite(); els.details.showModal();
  }
  function updateDetailFavorite() { if (!activeDetail) return; const saved = favorites.has(activeDetail.id); els.detailsFavorite.textContent = saved ? '✓  Remove from my list' : '＋  Add to my list'; els.detailsFavorite.setAttribute('aria-pressed', String(saved)); }
