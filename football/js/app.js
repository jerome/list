(() => {
  const app = document.getElementById('app');

  // ── Router ──────────────────────────────────────────────
  function getRoute() {
    const hash = location.hash.replace('#', '') || '/';
    const parts = hash.split('/').filter(Boolean);
    return { path: hash, parts };
  }

  function navigate(hash) {
    location.hash = hash;
  }

  window.addEventListener('hashchange', render);

  // ── Splash ───────────────────────────────────────────────
  function hideSplash() {
    const splash = document.querySelector('.splash');
    if (splash) {
      splash.style.opacity = '0';
      splash.style.transition = 'opacity 0.6s';
      setTimeout(() => splash.remove(), 600);
    }
  }

  // ── Render entry ─────────────────────────────────────────
  function render() {
    const { parts } = getRoute();
    const section = parts[0];

    if (section === 'league') {
      renderLeaguePage(parts[1]);
    } else if (section === 'team') {
      renderTeamPage(parts[1]);
    } else if (section === 'search') {
      renderSearchPage(decodeURIComponent(parts[1] || ''));
    } else {
      renderHomePage();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ── Header ───────────────────────────────────────────────
  function renderHeader(searchValue = '') {
    return `
      <header class="header">
        <div class="header-inner">
          <a class="logo" href="#/" onclick="return true">
            <span class="logo-ball">⚽</span>
            <span>FOOTBALL<span class="logo-world">WORLD</span></span>
          </a>
          <nav class="nav">
            <a class="nav-link" href="#/">Accueil</a>
            <a class="nav-link" href="#/league/premier-league">PL</a>
            <a class="nav-link" href="#/league/la-liga">LaLiga</a>
            <a class="nav-link" href="#/league/bundesliga">Bundesliga</a>
            <a class="nav-link" href="#/league/serie-a">Serie A</a>
            <a class="nav-link" href="#/league/ligue-1">Ligue 1</a>
          </nav>
          <div class="search-box">
            <input id="search-input" class="search-input" type="text" placeholder="Rechercher une équipe…" value="${escapeHtml(searchValue)}" autocomplete="off">
            <button class="search-btn" onclick="doSearch()">🔍</button>
          </div>
        </div>
      </header>`;
  }

  function bindSearch() {
    const input = document.getElementById('search-input');
    if (!input) return;
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') doSearch();
    });
  }

  window.doSearch = function () {
    const v = document.getElementById('search-input')?.value?.trim();
    if (v) navigate(`/search/${encodeURIComponent(v)}`);
  };

  // ── Footer ───────────────────────────────────────────────
  function renderFooter() {
    return `
      <footer class="footer">
        <div class="footer-inner">
          <div class="footer-logo">⚽ FOOTBALL<span style="color:var(--pink)">WORLD</span></div>
          <p class="footer-text">Le site de référence du football mondial — 150+ équipes, 15 ligues</p>
          <div class="footer-links">
            ${LEAGUES.map(l => `<a class="footer-link" href="#/league/${l.id}">${l.flag} ${l.name}</a>`).join('')}
          </div>
          <p class="footer-copy">© 2026 FootballWorld — Données illustratives</p>
        </div>
      </footer>`;
  }

  // ── HOME PAGE ────────────────────────────────────────────
  function renderHomePage() {
    const totalTeams = TEAMS.length;
    const html = `
      ${renderHeader()}
      <main>
        <section class="hero">
          <div class="hero-content">
            <div class="hero-badge">⚡ Saison 2025-26</div>
            <h1 class="hero-title">Le Football<br><span class="gradient-text">Mondial</span></h1>
            <p class="hero-sub">${totalTeams} équipes · ${LEAGUES.length} ligues · Stats en direct · Joueurs · Trophées</p>
            <div class="hero-stats">
              <div class="hero-stat"><span class="hero-stat-num">${totalTeams}</span><span class="hero-stat-label">Équipes</span></div>
              <div class="hero-stat"><span class="hero-stat-num">${LEAGUES.length}</span><span class="hero-stat-label">Ligues</span></div>
              <div class="hero-stat"><span class="hero-stat-num">${TEAMS.reduce((a,t)=>a+t.players.length,0)}+</span><span class="hero-stat-label">Joueurs</span></div>
            </div>
          </div>
          <div class="hero-ball-wrap">
            <div class="hero-ball">⚽</div>
          </div>
        </section>

        <section class="section">
          <div class="section-header">
            <h2 class="section-title">Toutes les <span class="gradient-text">Ligues</span></h2>
            <p class="section-sub">Explorez les meilleures compétitions du monde</p>
          </div>
          <div class="leagues-grid">
            ${LEAGUES.map(l => renderLeagueCard(l)).join('')}
          </div>
        </section>

        <section class="section">
          <div class="section-header">
            <h2 class="section-title">Équipes <span class="gradient-text">En Vedette</span></h2>
          </div>
          <div class="teams-grid">
            ${TEAMS.filter((_, i) => i < 12).map(t => renderTeamCard(t)).join('')}
          </div>
        </section>
      </main>
      ${renderFooter()}`;
    app.innerHTML = html;
    bindSearch();
  }

  function renderLeagueCard(league) {
    const teams = getTeamsByLeague(league.id);
    return `
      <a class="league-card" href="#/league/${league.id}" style="--league-color:${league.color};--league-accent:${league.accent}">
        <div class="league-flag">${league.flag}</div>
        <div class="league-info">
          <div class="league-name">${league.name}</div>
          <div class="league-country">${league.country}</div>
          <div class="league-count">${teams.length} équipes</div>
        </div>
        <div class="league-arrow">→</div>
      </a>`;
  }

  function renderTeamCard(team) {
    const league = getLeagueById(team.league);
    return `
      <a class="team-card" href="#/team/${team.id}">
        <div class="team-card-logo">
          <img src="${team.logo}" alt="${team.name}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
          <div class="team-logo-fallback" style="display:none">${team.shortName.slice(0,3).toUpperCase()}</div>
        </div>
        <div class="team-card-info">
          <div class="team-card-name">${team.name}</div>
          <div class="team-card-meta">
            <span>${league ? league.flag : ''} ${team.city}</span>
            <span>Fondé ${team.founded}</span>
          </div>
          <div class="team-card-league">${league ? league.name : ''}</div>
        </div>
        <div class="team-card-standing">
          <span class="standing-badge pos-${team.standing.pos <= 4 ? 'top' : team.standing.pos <= 8 ? 'mid' : 'low'}">${team.standing.pos}e</span>
          <span class="standing-pts">${team.standing.pts} pts</span>
        </div>
      </a>`;
  }

  // ── LEAGUE PAGE ──────────────────────────────────────────
  function renderLeaguePage(leagueId) {
    const league = getLeagueById(leagueId);
    if (!league) { renderHomePage(); return; }
    const teams = getLeagueStandings(leagueId);

    const html = `
      ${renderHeader()}
      <main>
        <section class="league-hero" style="--lh-color:${league.color};--lh-accent:${league.accent}">
          <div class="league-hero-inner">
            <div class="league-hero-flag">${league.flag}</div>
            <div>
              <h1 class="league-hero-title">${league.name}</h1>
              <p class="league-hero-sub">${league.country} · ${teams.length} équipes · Saison 2025-26</p>
            </div>
          </div>
        </section>

        <section class="section">
          <div class="section-header">
            <h2 class="section-title">Classement</h2>
          </div>
          <div class="standings-wrap">
            <table class="standings-table">
              <thead>
                <tr>
                  <th>#</th><th>Équipe</th><th>J</th><th>V</th><th>N</th><th>D</th>
                  <th>BP</th><th>BC</th><th>Diff</th><th>Pts</th>
                </tr>
              </thead>
              <tbody>
                ${teams.map((t, i) => `
                  <tr class="standing-row ${i < 4 ? 'ucl' : i < 6 ? 'uel' : ''}" onclick="navigate('/team/${t.id}')">
                    <td class="pos-cell">${i + 1}</td>
                    <td class="team-cell">
                      <img src="${t.logo}" class="standing-logo" alt="${t.name}" onerror="this.style.display='none'">
                      <a href="#/team/${t.id}" class="standing-name">${t.name}</a>
                    </td>
                    <td>${t.standing.played}</td>
                    <td>${t.standing.won}</td>
                    <td>${t.standing.drawn}</td>
                    <td>${t.standing.lost}</td>
                    <td>${t.standing.gf}</td>
                    <td>${t.standing.ga}</td>
                    <td class="${(t.standing.gf - t.standing.ga) > 0 ? 'positive' : 'negative'}">${t.standing.gf - t.standing.ga > 0 ? '+' : ''}${t.standing.gf - t.standing.ga}</td>
                    <td class="pts-cell"><strong>${t.standing.pts}</strong></td>
                  </tr>`).join('')}
              </tbody>
            </table>
            <div class="standings-legend">
              <span class="legend-ucl">●</span> Champions League
              <span class="legend-uel">●</span> Europa League
            </div>
          </div>
        </section>

        <section class="section">
          <div class="section-header">
            <h2 class="section-title">Toutes les équipes</h2>
          </div>
          <div class="teams-grid">
            ${teams.map(t => renderTeamCard(t)).join('')}
          </div>
        </section>
      </main>
      ${renderFooter()}`;
    app.innerHTML = html;
    bindSearch();
  }

  // ── TEAM PAGE ────────────────────────────────────────────
  function renderTeamPage(teamId) {
    const team = getTeamById(teamId);
    if (!team) { renderHomePage(); return; }
    const league = getLeagueById(team.league);
    const leagueTeams = getLeagueStandings(team.league);
    const leaguePos = leagueTeams.findIndex(t => t.id === teamId) + 1;
    const gd = team.standing.gf - team.standing.ga;
    const primaryColor = team.colors[0];
    const secondaryColor = team.colors[1];

    const html = `
      ${renderHeader()}
      <main>
        <section class="team-hero" style="--team-primary:${primaryColor};--team-secondary:${secondaryColor}">
          <div class="team-hero-bg"></div>
          <div class="team-hero-inner">
            <div class="team-hero-logo-wrap">
              <img src="${team.logo}" alt="${team.name}" class="team-hero-logo"
                onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
              <div class="team-logo-xl-fallback" style="display:none;background:${primaryColor}">${team.shortName.slice(0,3).toUpperCase()}</div>
            </div>
            <div class="team-hero-info">
              <div class="team-hero-breadcrumb">
                <a href="#/" class="breadcrumb-link">Accueil</a> →
                <a href="#/league/${team.league}" class="breadcrumb-link">${league ? league.name : ''}</a> →
                <span>${team.name}</span>
              </div>
              <h1 class="team-hero-title">${team.name}</h1>
              <div class="team-hero-meta">
                <span class="meta-pill">📍 ${team.city}</span>
                <span class="meta-pill">🏟️ ${team.stadium}</span>
                <span class="meta-pill">📅 Fondé ${team.founded}</span>
                <span class="meta-pill">👥 ${team.capacity.toLocaleString()} places</span>
              </div>
              <div class="team-hero-actions">
                <a href="${team.website}" target="_blank" rel="noopener" class="btn-official">
                  🌐 Site Officiel ↗
                </a>
                <a href="#/league/${team.league}" class="btn-league">
                  ${league ? league.flag : ''} ${league ? league.name : ''}
                </a>
              </div>
            </div>
          </div>
        </section>

        <div class="team-content">

          <!-- Stats rapides -->
          <section class="quick-stats">
            <div class="stat-card">
              <div class="stat-number">${leaguePos}${ordinalSuffix(leaguePos)}</div>
              <div class="stat-label">Classement</div>
            </div>
            <div class="stat-card">
              <div class="stat-number">${team.standing.pts}</div>
              <div class="stat-label">Points</div>
            </div>
            <div class="stat-card">
              <div class="stat-number">${team.standing.won}</div>
              <div class="stat-label">Victoires</div>
            </div>
            <div class="stat-card">
              <div class="stat-number ${gd >= 0 ? 'positive' : 'negative'}">${gd > 0 ? '+' : ''}${gd}</div>
              <div class="stat-label">Diff. buts</div>
            </div>
            <div class="stat-card">
              <div class="stat-number">${team.standing.gf}</div>
              <div class="stat-label">Buts marqués</div>
            </div>
            <div class="stat-card">
              <div class="stat-number">${team.standing.ga}</div>
              <div class="stat-label">Buts encaissés</div>
            </div>
          </section>

          <div class="team-grid-2col">

            <!-- Historique -->
            <section class="team-section card-glass">
              <h2 class="section-title-sm">📖 Histoire du club</h2>
              <p class="history-text">${team.history}</p>
            </section>

            <!-- Management -->
            <section class="team-section card-glass">
              <h2 class="section-title-sm">🎯 Management</h2>
              <div class="manager-card">
                <div class="manager-avatar">${team.manager.nationality}</div>
                <div class="manager-info">
                  <div class="manager-name">${team.manager.name}</div>
                  <div class="manager-role">Entraîneur principal</div>
                  <div class="manager-since">En poste depuis ${team.manager.since}</div>
                </div>
              </div>
            </section>

          </div>

          <!-- Trophées -->
          <section class="team-section">
            <h2 class="section-title">🏆 Palmarès</h2>
            <div class="trophies-grid">
              ${team.trophies.map(t => `
                <div class="trophy-card">
                  <div class="trophy-icon">🏆</div>
                  <div class="trophy-name">${t.name}</div>
                  <div class="trophy-count">×${t.count}</div>
                </div>`).join('')}
            </div>
          </section>

          <!-- Joueurs -->
          <section class="team-section">
            <h2 class="section-title">👕 Effectif actuel</h2>
            <div class="players-grid">
              ${team.players.map(p => `
                <div class="player-card">
                  <div class="player-number">${p.number}</div>
                  <div class="player-info">
                    <div class="player-name">${p.name}</div>
                    <div class="player-pos">${p.position}</div>
                  </div>
                  <div class="player-flag">${p.nationality}</div>
                </div>`).join('')}
            </div>
          </section>

          <!-- Classement dans la ligue -->
          <section class="team-section">
            <h2 class="section-title">📊 Classement — <a href="#/league/${team.league}" class="link-accent">${league ? league.name : ''}</a></h2>
            <div class="standings-wrap">
              <table class="standings-table">
                <thead>
                  <tr>
                    <th>#</th><th>Équipe</th><th>J</th><th>V</th><th>N</th><th>D</th>
                    <th>BP</th><th>BC</th><th>Diff</th><th>Pts</th>
                  </tr>
                </thead>
                <tbody>
                  ${leagueTeams.map((t, i) => `
                    <tr class="standing-row ${t.id === teamId ? 'current-team' : ''} ${i < 4 ? 'ucl' : i < 6 ? 'uel' : ''}"
                        onclick="navigate('/team/${t.id}')">
                      <td class="pos-cell">${i + 1}</td>
                      <td class="team-cell">
                        <img src="${t.logo}" class="standing-logo" alt="${t.name}" onerror="this.style.display='none'">
                        <a href="#/team/${t.id}" class="standing-name ${t.id === teamId ? 'standing-name-active' : ''}">${t.name}</a>
                      </td>
                      <td>${t.standing.played}</td>
                      <td>${t.standing.won}</td>
                      <td>${t.standing.drawn}</td>
                      <td>${t.standing.lost}</td>
                      <td>${t.standing.gf}</td>
                      <td>${t.standing.ga}</td>
                      <td class="${(t.standing.gf - t.standing.ga) > 0 ? 'positive' : 'negative'}">${t.standing.gf - t.standing.ga > 0 ? '+' : ''}${t.standing.gf - t.standing.ga}</td>
                      <td class="pts-cell"><strong>${t.standing.pts}</strong></td>
                    </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </section>

          <!-- Actualités -->
          <section class="team-section">
            <h2 class="section-title">📰 Actualités</h2>
            <div class="news-grid">
              ${team.news.map(n => `
                <div class="news-card">
                  <div class="news-league-badge">${league ? league.flag : ''} ${league ? league.name : ''}</div>
                  <div class="news-title">${n.title}</div>
                  <div class="news-date">${formatDate(n.date)}</div>
                </div>`).join('')}
            </div>
          </section>

        </div>
      </main>
      ${renderFooter()}`;
    app.innerHTML = html;
    bindSearch();
  }

  // ── SEARCH PAGE ──────────────────────────────────────────
  function renderSearchPage(query) {
    const results = query ? searchTeams(query) : [];
    const html = `
      ${renderHeader(query)}
      <main>
        <section class="section">
          <div class="section-header">
            <h2 class="section-title">
              ${query
                ? `Résultats pour <span class="gradient-text">"${escapeHtml(query)}"</span>`
                : 'Rechercher une équipe'}
            </h2>
            ${results.length > 0 ? `<p class="section-sub">${results.length} équipe${results.length > 1 ? 's' : ''} trouvée${results.length > 1 ? 's' : ''}</p>` : ''}
          </div>
          ${results.length === 0 && query
            ? `<div class="no-results">
                <div class="no-results-icon">🔍</div>
                <p>Aucune équipe trouvée pour "<strong>${escapeHtml(query)}</strong>"</p>
                <p class="no-results-hint">Essayez un nom de ville, de pays ou de compétition</p>
               </div>`
            : results.length > 0
              ? `<div class="teams-grid">${results.map(t => renderTeamCard(t)).join('')}</div>`
              : `<div class="search-all">
                  <p class="section-sub">Parcourez toutes les équipes par ligue :</p>
                  <div class="leagues-grid">${LEAGUES.map(l => renderLeagueCard(l)).join('')}</div>
                 </div>`
          }
        </section>
      </main>
      ${renderFooter()}`;
    app.innerHTML = html;
    bindSearch();
    document.getElementById('search-input')?.focus();
  }

  // ── Utils ─────────────────────────────────────────────────
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatDate(dateStr) {
    const d = new Date(dateStr);
    return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  function ordinalSuffix(n) {
    return n === 1 ? 'er' : 'e';
  }

  window.navigate = navigate;

  // ── Init ──────────────────────────────────────────────────
  setTimeout(() => {
    hideSplash();
    render();
  }, 1600);
})();
