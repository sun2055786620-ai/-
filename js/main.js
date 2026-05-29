(function () {
  "use strict";

  var activeLeague = "pl";
  var activeMatchday = 0;

  // ── DOM refs ──────────────────────────────────
  var mainContent = document.getElementById("mainContent");
  var nav = document.getElementById("nav");
  var themeBtn = document.getElementById("themeBtn");

  // ── Render helpers ────────────────────────────

  function renderLeagueInfo(league) {
    var l = MATCH_DATA[league];
    return (
      '<div class="league-info">' +
        '<div class="league-emblem ' + l.emblemClass + '">' + l.flag + "</div>" +
        '<div class="league-name">' +
          "<h2>" + l.name + "</h2>" +
          "<span>" + l.nameEn + " &middot; 2025–2026</span>" +
        "</div>" +
      "</div>"
    );
  }

  function renderMatchdayBar(league) {
    var l = MATCH_DATA[league];
    var html = '<div class="matchday-bar"><span class="matchday-label">比赛日</span>';
    l.matchdays.forEach(function (md, i) {
      html +=
        '<button class="matchday-btn' + (i === activeMatchday ? " active" : "") + '" data-index="' + i + '">' +
          md.label + ' <span style="font-size:11px;opacity:.6;margin-left:3px">' + md.date.slice(5) + "</span>" +
        "</button>";
    });
    html += "</div>";
    return html;
  }

  function renderMatches(league) {
    var md = MATCH_DATA[league].matchdays[activeMatchday];
    var html = '<div class="match-grid">';
    md.matches.forEach(function (m) {
      var homeClass = "";
      var awayClass = "";
      if (m.status === "played") {
        var parts = (m.score || "0-0").split("-");
        var h = Number(parts[0]);
        var a = Number(parts[1]);
        if (h > a) { homeClass = "winner"; awayClass = "loser"; }
        else if (a > h) { homeClass = "loser"; awayClass = "winner"; }
      }
      var statusHTML = m.status === "played"
        ? '<span class="match-status played">已完赛</span>'
        : '<span class="match-status upcoming">即将开始</span>';
      var scoreHTML = m.score === "—"
        ? '<div class="match-score upcoming-score">' + m.time + "</div>"
        : '<div class="match-score">' + m.score.split("-").join(' <span class="score-dash">–</span> ') + "</div>";
      html +=
        '<div class="match-card">' +
          '<div class="match-meta">' +
            '<div class="date">' + md.date + "</div>" +
            '<div class="time">' + m.time + "</div>" +
            statusHTML +
            '<div class="venue">' + m.venue + "</div>" +
          "</div>" +
          '<div class="match-teams">' +
            '<div class="team-row ' + homeClass + '"><span class="team-crest">' + m.homeFlag + "</span><span>" + m.home + "</span></div>" +
            '<div class="team-row ' + awayClass + '"><span class="team-crest">' + m.awayFlag + "</span><span>" + m.away + "</span></div>" +
          "</div>" +
          scoreHTML +
        "</div>";
    });
    html += "</div>";
    return html;
  }

  function render() {
    mainContent.innerHTML =
      renderLeagueInfo(activeLeague) +
      renderMatchdayBar(activeLeague) +
      renderMatches(activeLeague);
  }

  // ── Event delegation ──────────────────────────

  nav.addEventListener("click", function (e) {
    var tab = e.target.closest(".nav-tab");
    if (!tab) return;
    var tabs = nav.querySelectorAll(".nav-tab");
    for (var i = 0; i < tabs.length; i++) tabs[i].classList.remove("active");
    tab.classList.add("active");
    activeLeague = tab.getAttribute("data-league");
    activeMatchday = 0;
    render();
  });

  mainContent.addEventListener("click", function (e) {
    var btn = e.target.closest(".matchday-btn");
    if (!btn) return;
    activeMatchday = Number(btn.getAttribute("data-index"));
    render();
  });

  // ── Theme ─────────────────────────────────────

  function updateThemeIcon() {
    var isDark = document.documentElement.getAttribute("data-theme") === "dark";
    themeBtn.innerHTML = isDark
      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
  }

  themeBtn.addEventListener("click", function () {
    var html = document.documentElement;
    var isDark = html.getAttribute("data-theme") === "dark";
    html.setAttribute("data-theme", isDark ? "light" : "dark");
    updateThemeIcon();
  });

  // ── Init ──────────────────────────────────────

  (function init() {
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.setAttribute("data-theme", prefersDark ? "dark" : "light");
    updateThemeIcon();
    render();
  })();
})();
