// StatAtlas — hash router and renderers. No network, no libraries:
// every chart is inline SVG-free HTML bars drawn from data.js.

(function () {
  "use strict";

  var view = document.getElementById("view");
  var HIGHER_BETTER = { population: true, gdp: true, gdppc: true, life: true, unemployment: false, internet: true };

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function byCode(code) {
    for (var i = 0; i < COUNTRIES.length; i++) if (COUNTRIES[i].code === code) return COUNTRIES[i];
    return null;
  }

  function indicator(id) {
    for (var i = 0; i < INDICATORS.length; i++) if (INDICATORS[i].id === id) return INDICATORS[i];
    return INDICATORS[0];
  }

  // Rank of a country on one indicator: 1 is best (highest, except unemployment).
  function rankOf(country, indId) {
    var sorted = COUNTRIES.slice().sort(function (a, b) {
      return HIGHER_BETTER[indId] ? b[indId] - a[indId] : a[indId] - b[indId];
    });
    for (var i = 0; i < sorted.length; i++) if (sorted[i].code === country.code) return i + 1;
    return sorted.length;
  }

  function sortedBy(indId) {
    return COUNTRIES.slice().sort(function (a, b) {
      return HIGHER_BETTER[indId] ? b[indId] - a[indId] : a[indId] - b[indId];
    });
  }

  function barChart(indId, opts) {
    opts = opts || {};
    var ind = indicator(indId);
    var rows = sortedBy(indId);
    var max = 0;
    rows.forEach(function (c) { if (c[indId] > max) max = c[indId]; });
    var html = '<div class="chart-card"><h3>' + esc(ind.label) + '</h3>'
      + '<p class="chart-sub">' + esc(ind.source) + ' · ' + ind.year
      + (HIGHER_BETTER[indId] ? '' : ' · lower is better') + '</p>';
    rows.forEach(function (c, i) {
      var pct = Math.max(2, (c[indId] / max) * 100);
      var label = opts.link === false ? esc(c.name)
        : '<a href="#/country/' + c.code + '">' + esc(c.name) + '</a>';
      html += '<div class="bar-row"><span class="bar-rank">' + (i + 1) + '</span>'
        + '<span class="bar-label">' + label + '</span>'
        + '<span class="bar-track"><span class="bar-fill' + (i === 0 ? ' top' : '') + '" style="width:' + pct.toFixed(1) + '%"></span></span>'
        + '<span class="bar-value">' + esc(ind.format(c[indId])) + '</span></div>';
    });
    return html + '</div>';
  }

  function countryCard(c) {
    var pop = indicator("population"), gdp = indicator("gdp"), life = indicator("life");
    return '<a class="country-card" href="#/country/' + c.code + '">'
      + '<h3>' + esc(c.name) + ' <span class="code">' + c.code + ' · ' + esc(c.capital) + '</span></h3>'
      + '<p class="country-meta">' + esc(c.region) + ' · ranked #' + rankOf(c, "population")
      + ' by population of ' + COUNTRIES.length + ' countries</p>'
      + '<div class="mini-stats">'
      + '<div class="ms"><div class="v">' + esc(pop.format(c.population)) + '</div><div class="k">Population</div></div>'
      + '<div class="ms"><div class="v">' + esc(gdp.format(c.gdp)) + '</div><div class="k">GDP</div></div>'
      + '<div class="ms"><div class="v">' + esc(life.format(c.life)) + '</div><div class="k">Life expectancy</div></div>'
      + '</div>'
      + '<p class="blurb">' + esc(c.blurb) + '</p>'
      + '<div class="card-cta">See full profile →</div>'
      + '</a>';
  }

  function renderHome() {
    var pop = indicator("population");
    var html = '<section class="hero-band">'
      + '<p class="eyebrow" style="color:var(--amber)">Eight countries · six indicators · one source each</p>'
      + '<h1>How do countries actually compare?</h1>'
      + '<p class="lede">StatAtlas puts real national statistics side by side — population, GDP, '
      + 'life expectancy, unemployment and internet use — with every figure traced to its source '
      + 'and year. Pick a country, rank them all, or put two head to head.</p>'
      + '<div class="world-totals">'
      + '<div class="world-total"><div class="big">' + esc(pop.format(WORLD.population)) + '</div><div class="lbl">People on Earth, 2024</div></div>'
      + '<div class="world-total"><div class="big">$111.7 tn</div><div class="lbl">World GDP, 2024</div></div>'
      + '<div class="world-total"><div class="big">8</div><div class="lbl">Countries profiled</div></div>'
      + '</div>'
      + '<p class="world-note">' + esc(WORLD.note) + '</p>'
      + '</section>';

    html += '<h2>At a glance</h2><p class="section-note">The headline numbers for every country in this set.</p><div class="tiles">';
    var tiles = [
      ["Most populous", "India", "1.45 bn people", "China is second at 1.41 bn"],
      ["Largest economy", "United States", "$29.18 tn GDP", "26% of world output"],
      ["Longest-lived", "Japan", "84.0 years", "Germany is next at 81.0"],
      ["Most online", "United States", "93.5% use the internet", "Germany is close at 92.5%"],
    ];
    tiles.forEach(function (t) {
      html += '<div class="tile"><div class="t-label">' + esc(t[0]) + '</div>'
        + '<div class="t-value">' + esc(t[1]) + '</div><div class="t-sub">' + esc(t[2]) + ' · ' + esc(t[3]) + '</div></div>';
    });
    html += '</div>';

    html += '<h2>Population, 2024</h2>' + barChart("population");
    html += '<h2>GDP, 2024</h2>' + barChart("gdp");

    html += '<h2>Explore the countries</h2><p class="section-note">Every profile lists all six indicators with source and year.</p><div class="card-grid">';
    COUNTRIES.forEach(function (c) { html += countryCard(c); });
    html += '</div>';
    return html;
  }

  function renderCountry(code) {
    var c = byCode(code);
    if (!c) return renderNotFound();
    var html = '<div class="page-head profile-head"><div>'
      + '<p class="eyebrow">' + esc(c.region) + ' · Capital ' + esc(c.capital) + '</p>'
      + '<h1>' + esc(c.name) + '</h1>'
      + '<p class="lede">' + esc(c.blurb) + '</p></div>'
      + '<a class="back-link" href="#/">← All countries</a></div>';

    html += '<div class="stat-grid">';
    INDICATORS.forEach(function (ind) {
      html += '<div class="stat-box"><div class="s-label">' + esc(ind.label) + '</div>'
        + '<div class="s-value">' + esc(ind.format(c[ind.id])) + '</div>'
        + '<div class="s-sub">' + esc(ind.source) + ' · ' + ind.year + '</div>'
        + '<div class="s-rank">Ranked #' + rankOf(c, ind.id) + ' of ' + COUNTRIES.length + '</div></div>';
    });
    html += '</div>';

    html += '<h2>How ' + esc(c.name) + ' compares</h2>'
      + '<p class="section-note">Each chart ranks all eight countries on one indicator.</p>';
    html += barChart("population");
    html += barChart("gdp");
    html += barChart("gdppc");
    html += barChart("life");

    html += '<h2>Compare with another country</h2><div class="compare-strip"><span class="lbl">Put ' + esc(c.name) + ' against:</span>';
    COUNTRIES.forEach(function (o) {
      if (o.code !== c.code) html += '<a class="chip" href="#/compare?a=' + c.code + '&b=' + o.code + '">' + esc(o.name) + '</a>';
    });
    html += '</div>';
    return html;
  }

  var currentSort = "population";
  function renderRankings(sortId) {
    if (sortId) currentSort = sortId;
    var ind = indicator(currentSort);
    var rows = sortedBy(currentSort);
    var html = '<div class="page-head"><p class="eyebrow">All eight countries, side by side</p>'
      + '<h1>Rankings</h1><p class="lede">Every indicator, every country, one table. '
      + 'Click a column heading to re-sort the table by that indicator. '
      + 'For unemployment, #1 is the lowest rate — lower is better.</p></div>';

    html += '<div class="table-wrap"><table class="data"><thead><tr><th>#</th><th>Country</th>';
    INDICATORS.forEach(function (i) {
      var arrow = i.id === currentSort ? (HIGHER_BETTER[i.id] ? ' ↓' : ' ↑') : '';
      html += '<th class="num"><button data-sort="' + i.id + '" type="button">' + esc(i.short) + arrow + '</button></th>';
    });
    html += '</tr></thead><tbody>';
    rows.forEach(function (c, i) {
      html += '<tr><td>' + (i + 1) + '</td><td class="country-cell"><a href="#/country/' + c.code + '">' + esc(c.name) + '</a></td>';
      INDICATORS.forEach(function (i2) {
        var best = rankOf(c, i2.id) === 1;
        html += '<td class="num' + (best ? ' best' : '') + '">' + esc(i2.format(c[i2.id])) + '</td>';
      });
      html += '</tr>';
    });
    html += '</tbody></table></div>';
    html += '<p class="section-note">Bold teal values are the best in the set on that indicator. '
      + 'Sources and years: see the <a href="#/sources">Sources</a> page.</p>';
    html += barChart(currentSort);
    return html;
  }

  function parseQuery(q) {
    var out = {};
    (q || "").split("&").forEach(function (pair) {
      var kv = pair.split("=");
      if (kv[0]) out[decodeURIComponent(kv[0])] = decodeURIComponent(kv[1] || "");
    });
    return out;
  }

  function renderCompare(aCode, bCode) {
    var a = byCode(aCode) || byCode("USA");
    var b = byCode(bCode) || byCode("CHN");
    if (a.code === b.code) b = byCode(a.code === "USA" ? "CHN" : "USA");
    var html = '<div class="page-head"><p class="eyebrow">Head to head</p>'
      + '<h1>Compare countries</h1><p class="lede">Pick any two countries and see every indicator side by side. '
      + 'The better value on each row is highlighted.</p></div>';

    html += '<div class="compare-controls">'
      + '<div class="field"><label for="cmp-a">First country</label><select id="cmp-a">'
      + COUNTRIES.map(function (c) { return '<option value="' + c.code + '"' + (c.code === a.code ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join("")
      + '</select></div><div class="vs-badge">vs</div>'
      + '<div class="field"><label for="cmp-b">Second country</label><select id="cmp-b">'
      + COUNTRIES.map(function (c) { return '<option value="' + c.code + '"' + (c.code === b.code ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join("")
      + '</select></div></div>';

    var wins = { a: 0, b: 0 };
    html += '<div class="table-wrap"><table class="data"><thead><tr><th>Indicator</th>'
      + '<th class="num">' + esc(a.name) + '</th><th class="num">' + esc(b.name) + '</th><th>Source · year</th></tr></thead><tbody>';
    INDICATORS.forEach(function (ind) {
      var av = a[ind.id], bv = b[ind.id];
      var aWins = HIGHER_BETTER[ind.id] ? av > bv : av < bv;
      var bWins = HIGHER_BETTER[ind.id] ? bv > av : bv < av;
      if (aWins) wins.a++; if (bWins) wins.b++;
      html += '<tr><td>' + esc(ind.label) + ' <span style="color:var(--ink-soft);font-size:13px">(' + esc(ind.unit) + ')</span></td>'
        + '<td class="num' + (aWins ? ' best' : '') + '">' + esc(ind.plain(av)) + '</td>'
        + '<td class="num' + (bWins ? ' best' : '') + '">' + esc(ind.plain(bv)) + '</td>'
        + '<td style="font-size:13px;color:var(--ink-soft)">' + esc(ind.source) + ' · ' + ind.year + '</td></tr>';
    });
    html += '</tbody></table></div>';

    var leader = wins.a > wins.b ? a : wins.b > wins.a ? b : null;
    html += '<div class="winner-note">' + (leader
      ? '<strong>' + esc(leader.name) + ' leads ' + Math.max(wins.a, wins.b) + '–' + Math.min(wins.a, wins.b) + '</strong> on the six indicators.'
      : '<strong>Dead even — 3–3.</strong> These two countries split the six indicators.')
      + ' The “better” value is the higher one, except unemployment, where lower wins.'
      + ' <a href="#/country/' + a.code + '">Full profile: ' + esc(a.name) + '</a> · '
      + '<a href="#/country/' + b.code + '">Full profile: ' + esc(b.name) + '</a></div>';

    html += '<h2>Population</h2>' + barChart("population");
    html += '<h2>GDP per capita</h2>' + barChart("gdppc");
    return html;
  }

  function renderSources() {
    var html = '<div class="page-head"><p class="eyebrow">Where every number comes from</p>'
      + '<h1>Sources &amp; method</h1><p class="lede">StatAtlas shows figures exactly as published. '
      + 'Each indicator names its source series and reference year on every page it appears on; '
      + 'the full list is here.</p></div>';
    html += '<div class="source-list">';
    SOURCES.forEach(function (s) {
      html += '<div class="source-item"><h3>' + esc(s.title) + '</h3><p>' + esc(s.detail) + '</p>'
        + '<div class="src-url">' + esc(s.url) + '</div></div>';
    });
    html += '</div>';
    html += '<div class="callout"><p><strong>Method note.</strong> ' + esc(METHOD_NOTE) + '</p></div>';
    html += '<h2>Indicator reference</h2><div class="table-wrap"><table class="data"><thead><tr>'
      + '<th>Indicator</th><th>Source series</th><th class="num">Year</th></tr></thead><tbody>';
    INDICATORS.forEach(function (ind) {
      html += '<tr><td>' + esc(ind.label) + '</td><td>' + esc(ind.source) + ' · ' + esc(ind.code) + '</td><td class="num">' + ind.year + '</td></tr>';
    });
    html += '</tbody></table></div>';
    return html;
  }

  function renderNotFound() {
    return '<div class="page-head"><h1>Page not found</h1>'
      + '<p class="lede">That country or page is not in this atlas. '
      + '<a href="#/">Back to the overview</a>, or browse the <a href="#/rankings">rankings</a>.</p></div>';
  }

  function setActiveNav(name) {
    var links = document.querySelectorAll(".main-nav a");
    links.forEach(function (l) { l.classList.toggle("active", l.getAttribute("data-nav") === name); });
  }

  function route() {
    var hash = location.hash || "#/";
    var parts = hash.replace(/^#\/?/, "").split("?");
    var path = parts[0] || "";
    var query = parseQuery(parts[1] || "");
    var segs = path.split("/").filter(Boolean);
    var html, nav = "home";
    if (segs.length === 0) { html = renderHome(); }
    else if (segs[0] === "country" && segs[1]) { html = renderCountry(segs[1].toUpperCase()); nav = ""; }
    else if (segs[0] === "rankings") { html = renderRankings(); nav = "rankings"; }
    else if (segs[0] === "compare") { html = renderCompare(query.a, query.b); nav = "compare"; }
    else if (segs[0] === "sources") { html = renderSources(); nav = "sources"; }
    else { html = renderNotFound(); nav = ""; }
    view.innerHTML = html;
    setActiveNav(nav);
    window.scrollTo(0, 0);
    bindControls();
  }

  function bindControls() {
    var sortBtns = view.querySelectorAll("button[data-sort]");
    sortBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        view.innerHTML = renderRankings(btn.getAttribute("data-sort"));
        setActiveNav("rankings");
        bindControls();
      });
    });
    var selA = document.getElementById("cmp-a"), selB = document.getElementById("cmp-b");
    if (selA && selB) {
      var go = function () {
        if (selA.value === selB.value) return;
        location.hash = "#/compare?a=" + selA.value + "&b=" + selB.value;
      };
      selA.addEventListener("change", go);
      selB.addEventListener("change", go);
    }
  }

  window.addEventListener("hashchange", route);
  route();
})();
