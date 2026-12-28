  'use strict';
  const STORE_KEY = 'watchit.tmdbCredential.v1';
  const FAVORITES_KEY = 'watchit.favorites.v1';
  const IMG = 'https://image.tmdb.org/t/p/';
  const DEMO = [
    { id: 693134, title: 'Dune: Part Two', release_date: '2024-02-27', vote_average: 8.2, poster_path: '/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg', backdrop_path: '/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg', overview: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. A sample entry using TMDB movie ID 693134.', genre_ids: [878, 12] },
    { id: 872585, title: 'Oppenheimer', release_date: '2023-07-19', vote_average: 8.1, poster_path: '/ptpr0kGAckfQkJeJIt8st5dglvd.jpg', backdrop_path: '/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg', overview: 'The story of J. Robert Oppenheimer and his role in the development of the atomic bomb. Sample catalog entry; live details are available with your own TMDB credential.', genre_ids: [18, 36] },
    { id: 569094, title: 'Spider-Man: Across the Spider-Verse', release_date: '2023-05-31', vote_average: 8.4, poster_path: '/8Vt6mWEReuyOf61Lnj5XjIl7y.jpg', backdrop_path: '/4HodYYKEIsGOdinkGi2Ucz6X9i0.jpg', overview: 'Miles Morales journeys across the Multiverse and meets a team of Spider-People protecting its existence.', genre_ids: [16, 28] },
    { id: 157336, title: 'Interstellar', release_date: '2014-11-05', vote_average: 8.5, poster_path: '/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg', backdrop_path: '/xJHokMbljvjADYdit5fK5VQsXEG.jpg', overview: 'A team of explorers travels beyond this galaxy to discover whether mankind has a future among the stars.', genre_ids: [12, 18] },
    { id: 792307, title: 'Poor Things', release_date: '2023-12-07', vote_average: 7.7, poster_path: '/kCGlIMHnOm8JPXq3rXM6c5wMxcT.jpg', backdrop_path: '/gIo8sK9gjv9x7F4l5d8N1Q2q6qP.jpg', overview: 'The incredible tale and fantastical evolution of Bella Baxter, a young woman brought back to life by an unorthodox scientist.', genre_ids: [878, 10749] },
    { id: 414906, title: 'The Batman', release_date: '2022-03-01', vote_average: 7.7, poster_path: '/74xTEgt7R36Fpooo50r9T25onhq.jpg', backdrop_path: '/b0PlSFdDwbyK0cf5RxwDpaOJQvQ.jpg', overview: 'Batman ventures into Gotham City’s underworld when a sadistic killer leaves behind a trail of cryptic clues.', genre_ids: [80, 9648] },
    { id: 27205, title: 'Inception', release_date: '2010-07-15', vote_average: 8.4, poster_path: '/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg', backdrop_path: '/s3TBrRGB1iav7gFOCNx3H31MoES.jpg', overview: 'A skilled thief enters the dreams of others to steal their secrets — and faces one last, impossible job.', genre_ids: [28, 878] },
    { id: 278, title: 'The Shawshank Redemption', release_date: '1994-09-23', vote_average: 8.7, poster_path: '/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg', backdrop_path: '/kXfqcdQKsToO0OUXHcrrNCHDBzO.jpg', overview: 'A banker sentenced to life in prison forms an unlikely friendship and quietly holds on to hope.', genre_ids: [18, 80] },
    { id: 496243, title: 'Parasite', release_date: '2019-05-30', vote_average: 8.5, poster_path: '/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg', backdrop_path: '/TU9NIjwzjoKPwQHoHshkFcQUCG.jpg', overview: 'A poor family gradually infiltrates a wealthy household, with unexpected consequences.', genre_ids: [35, 53] },
    { id: 438631, title: 'Dune', release_date: '2021-09-15', vote_average: 7.8, poster_path: '/d5NXSklXo0qyIYkgV94XAgMIckC.jpg', backdrop_path: '/jYEW5xZkZk2WTrdbMGAPFuBqbDc.jpg', overview: 'Paul Atreides travels to the most dangerous planet in the universe to secure the future of his family and people.', genre_ids: [878, 12] },
    { id: 106, title: 'Predator', release_date: '1987-06-12', vote_average: 7.5, poster_path: '/k3mW4qfJo6SKqe6laRyNGnbB9n5.jpg', backdrop_path: '/f1rH3s7Yl9Hj0s6QmV7d1eD9KpA.jpg', overview: 'An elite rescue team finds itself hunted in the jungle by a powerful, unseen presence.', genre_ids: [878, 28] },
    { id: 299534, title: 'Avengers: Endgame', release_date: '2019-04-24', vote_average: 8.3, poster_path: '/ulzhLuWrPK07P1YkdWQLZnQh1JL.jpg', backdrop_path: '/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg', overview: 'The remaining heroes assemble for one last effort to reverse the damage caused by Thanos.', genre_ids: [12, 878] }
  ].map(movie => ({ ...movie, demo: true }));

  const $ = (id) => document.getElementById(id);
  const els = {
    status: $('app-status'), hero: $('hero'), heroTitle: $('hero-title'), heroDesc: $('hero-description'), heroYear: $('hero-year'), heroDetails: $('hero-details'), heroSave: $('hero-save'),
    home: $('home-content'), popularSection: $('popular-section'), topSection: $('top-section'), searchSection: $('search-results'), searchGrid: $('search-grid'), searchEmpty: $('search-empty'), searchSummary: $('search-summary'),
    favoritesView: $('favorites-view'), favoritesGrid: $('favorites-grid'), favoritesEmpty: $('favorites-empty'), favCount: $('fav-count'), searchForm: $('search-form'), searchInput: $('search-input'), clearSearch: document.querySelector('.clear-search'),
    settings: $('settings-dialog'), credentialType: $('credential-type'), credentialValue: $('credential-value'), settingsMessage: $('settings-message'), details: $('details-dialog'), detailsBackdrop: $('details-backdrop'), detailsTitle: $('details-title'), detailsMeta: $('details-meta'), detailsOverview: $('details-overview'), detailsPlay: $('details-play'), detailsFavorite: $('details-favorite'), player: $('player-dialog'), playerTitle: $('player-title'), playerSlot: $('player-slot')
  };
  let credential = readStorage(STORE_KEY, null);
  const storedFavoritesValue = readStorage(FAVORITES_KEY, []);
  const storedFavorites = Array.isArray(storedFavoritesValue) ? storedFavoritesValue : [];
  let favorites = new Set(storedFavorites.map(item => Number(typeof item === 'object' && item !== null ? item.id : item)).filter(id => Number.isInteger(id) && id > 0));
  let catalog = new Map(DEMO.map(movie => [movie.id, movie]));
  storedFavorites.filter(item => item && typeof item === 'object' && Number.isInteger(Number(item.id))).forEach(item => catalog.set(Number(item.id), item));
  let featured = DEMO[0];
  let activeDetail = null;
  let activeView = 'home';
  let searchTimer = null;

  function readStorage(key, fallback) { try { const value = JSON.parse(localStorage.getItem(key)); return value ?? fallback; } catch (_) { return fallback; } }
  function writeStorage(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (_) { setStatus('This browser could not save local data. Check your storage settings.'); return false; } }
  function setStatus(message) { els.status.textContent = message; els.status.hidden = !message; }
  function imageUrl(path, size) { return typeof path === 'string' && /^\/[A-Za-z0-9_./-]+$/.test(path) && !path.includes('..') ? IMG + size + path : ''; }
  function movieFromApi(movie) {
    if (!movie || !Number.isInteger(Number(movie.id)) || Number(movie.id) <= 0) return null;
    return { id: Number(movie.id), title: String(movie.title || movie.name || 'Untitled film').slice(0, 180), release_date: String(movie.release_date || ''), vote_average: Number(movie.vote_average) || 0, poster_path: movie.poster_path || '', backdrop_path: movie.backdrop_path || '', overview: String(movie.overview || 'No synopsis is available for this film yet.').slice(0, 2400), genre_ids: Array.isArray(movie.genre_ids) ? movie.genre_ids : [], demo: false };
  }
  function rememberMovies(movies) { movies.forEach(movie => catalog.set(movie.id, movie)); }
  function posterImage(movie, size='w342') { const img = document.createElement('img'); img.className = 'poster'; img.loading = 'lazy'; img.alt = `${movie.title} poster`; img.src = imageUrl(movie.poster_path, size); img.addEventListener('error', () => { img.removeAttribute('src'); img.alt = `${movie.title} poster unavailable`; }, { once: true }); return img; }
