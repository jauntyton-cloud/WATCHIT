  function openPlayer(movie) {
    if (!movie || !Number.isInteger(Number(movie.id)) || Number(movie.id) <= 0) { setStatus('This film does not have a valid TMDB ID for playback.'); return; }
    els.playerTitle.textContent = movie.title; els.playerSlot.replaceChildren();
    const frame = document.createElement('iframe'); frame.title = `External FrameXTV player for ${movie.title}`; frame.loading = 'lazy'; frame.referrerPolicy = 'strict-origin-when-cross-origin'; frame.allowFullscreen = true; frame.setAttribute('allow', 'fullscreen; picture-in-picture'); frame.src = `https://framextv.cc/embed/${encodeURIComponent(String(movie.id))}`; els.playerSlot.append(frame); els.player.showModal();
  }
  function openSettings() { els.credentialValue.value = ''; els.credentialType.value = credential?.type === 'v4' ? 'v4' : 'v3'; els.settingsMessage.textContent = credential ? 'A credential is saved on this device. Paste a new one to replace it, or remove it below.' : ''; els.settings.showModal(); }
  async function saveCredential() {
    const value = els.credentialValue.value.trim(); if (!value) { els.settingsMessage.textContent = 'Paste a TMDB credential first.'; els.credentialValue.focus(); return; }
    credential = { type: els.credentialType.value === 'v4' ? 'v4' : 'v3', value };
    if (!writeStorage(STORE_KEY, credential)) { credential = null; return; }
    els.credentialValue.value = ''; els.settingsMessage.textContent = 'Credential saved locally. Checking TMDB…';
    const ok = await loadLiveCatalog(); els.settingsMessage.textContent = ok ? 'Connected. Live movie lists are ready.' : 'Could not confirm the credential. Check it and try again; the sample catalog remains available.';
  }
  async function removeCredential() { credential = null; try { localStorage.removeItem(STORE_KEY); } catch (_) {} els.credentialValue.value = ''; els.settingsMessage.textContent = 'Credential removed. Showing the sample catalog.'; setStatus('Using the sample catalog. Add your own TMDB credential in settings for live lists.'); renderRow('trending-row', demoFor('trending-row')); renderRow('popular-row', demoFor('popular-row')); renderRow('top-row', demoFor('top-row')); setHero(DEMO[0]); }

  document.querySelectorAll('.nav-link').forEach(button => button.addEventListener('click', () => { els.searchInput.value = ''; els.clearSearch.hidden = true; showView(button.dataset.view); }));
  els.searchForm.addEventListener('submit', event => { event.preventDefault(); clearTimeout(searchTimer); runSearch(els.searchInput.value); });
  els.searchInput.addEventListener('input', () => { clearTimeout(searchTimer); const value = els.searchInput.value; els.clearSearch.hidden = !value.trim(); if (!value.trim()) { showView('home'); return; } searchTimer = setTimeout(() => runSearch(value), 350); });
  els.clearSearch.addEventListener('click', () => { els.searchInput.value = ''; els.clearSearch.hidden = true; showView('home'); els.searchInput.focus(); });
  $('settings-open').addEventListener('click', openSettings); $('footer-settings').addEventListener('click', openSettings); $('save-credential').addEventListener('click', saveCredential); $('remove-credential').addEventListener('click', removeCredential);
  els.heroDetails.addEventListener('click', () => openDetails(featured)); els.heroSave.addEventListener('click', () => toggleFavorite(featured));
  els.detailsFavorite.addEventListener('click', () => { if (activeDetail) toggleFavorite(activeDetail); });
  els.detailsPlay.addEventListener('click', () => { const movie = activeDetail; els.details.close(); openPlayer(movie); });
  els.player.addEventListener('close', () => els.playerSlot.replaceChildren());
  const logo = document.querySelector('.tmdb-logo'); logo.addEventListener('error', () => logo.parentElement.classList.add('logo-error'), { once: true });
  $('year-now').textContent = String(new Date().getFullYear());
  updateFavoriteCount(); renderFavorites(); renderRow('trending-row', demoFor('trending-row')); renderRow('popular-row', demoFor('popular-row')); renderRow('top-row', demoFor('top-row')); setHero(DEMO[0]);
  if (credential) loadLiveCatalog(); else setStatus('DEMO CATALOG · Add your own TMDB credential in settings to load live movie data.');
