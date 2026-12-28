  async function tmdbFetch(path, params={}) {
    if (!credential || !credential.value) throw new Error('No TMDB credential saved.');
    const url = new URL(`https://api.themoviedb.org/3/${path}`); url.searchParams.set('language', 'en-US');
    Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, String(value)));
    const headers = { accept: 'application/json' };
    if (credential.type === 'v3') url.searchParams.set('api_key', credential.value);
    else headers.Authorization = `Bearer ${credential.value}`;
    const response = await fetch(url, { headers });
    if (!response.ok) { let detail = ''; try { const body = await response.json(); detail = body.status_message || ''; } catch (_) {} throw new Error(detail || `TMDB returned HTTP ${response.status}.`); }
    const body = await response.json(); return Array.isArray(body.results) ? body.results.map(movieFromApi).filter(Boolean) : [];
  }
  async function loadLiveCatalog() {
    if (!credential || !credential.value) return false;
    setStatus('Loading live movie lists from TMDB…');
    const endpoints = [['trending-row', 'trending/movie/week'], ['popular-row', 'movie/popular'], ['top-row', 'movie/top_rated']];
    const results = await Promise.allSettled(endpoints.map(([, path]) => tmdbFetch(path)));
    let successes = 0;
    results.forEach((result, index) => { const [id] = endpoints[index]; if (result.status === 'fulfilled' && result.value.length) { successes++; rememberMovies(result.value); renderRow(id, result.value); } else renderRow(id, demoFor(id)); });
    const heroMovies = results[0].status === 'fulfilled' ? results[0].value : [];
    if (heroMovies.length) setHero(heroMovies[0]);
    if (successes) { setStatus(successes === endpoints.length ? 'Live TMDB movie lists loaded.' : 'Some TMDB lists could not load; sample films fill the missing sections.'); return true; }
    setStatus(`Could not load TMDB lists (${results[0].reason?.message || 'check your credential or connection'}). Showing the demo catalog instead.`); return false;
  }
  function demoFor(id) { if (id === 'top-row') return [...DEMO].sort((a,b) => b.vote_average - a.vote_average).slice(0, 8); if (id === 'popular-row') return [...DEMO].slice(4, 12); return [...DEMO].slice(0, 8); }
  async function runSearch(query, switchView=true) {
    const term = query.trim(); els.clearSearch.hidden = !term;
    if (!term) { if (switchView) showView('home'); return; }
    if (switchView) showView('search'); else if (activeView !== 'search') return;
    els.searchSummary.textContent = credential ? 'Searching TMDB…' : 'Sample catalog'; els.searchEmpty.hidden = true;
    try {
      let movies;
      if (credential) movies = await tmdbFetch('search/movie', { query: term, include_adult: false });
      else movies = DEMO.filter(movie => movie.title.toLowerCase().includes(term.toLowerCase()));
      rememberMovies(movies); renderGrid(els.searchGrid, movies); els.searchSummary.textContent = `${movies.length} ${movies.length === 1 ? 'film' : 'films'}${credential ? ' from TMDB' : ' in the demo catalog'}`; els.searchEmpty.hidden = movies.length > 0;
    } catch (error) { els.searchGrid.replaceChildren(); els.searchSummary.textContent = 'Search unavailable'; els.searchEmpty.textContent = `TMDB search could not load: ${error.message}`; els.searchEmpty.hidden = false; }
  }
