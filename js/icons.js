/* Ikon SVG lokal (tanpa CDN). Pakai namanya pada config.js, mis. icon: "wifi". */
(function () {
  "use strict";
  var P = {
    network: '<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4M5 16v-4h14v4"/>',
    cable: '<path d="M7 2v5M11 2v5M5 7h8v5a4 4 0 0 1-8 0zM9 16v2a4 4 0 0 0 8 0v-6a3 3 0 0 1 3-3"/>',
    router: '<rect x="3" y="13" width="18" height="8" rx="2"/><path d="M7 17h.01M11 17h.01M17 13V9M13.5 6.5a5 5 0 0 1 7 0"/>',
    server: '<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.01M7 17.5h.01"/>',
    layers: '<path d="M12 2l10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
    wrench: '<path d="M14.7 6.3a4 4 0 0 0-5 5L3 18l3 3 6.7-6.7a4 4 0 0 0 5-5l-2.5 2.5-3-3z"/>',
    wifi: '<path d="M2 9a15 15 0 0 1 20 0M5 13a10 10 0 0 1 14 0M8.5 16.5a5 5 0 0 1 7 0M12 20h.01"/>',
    fiber: '<path d="M2 15c7 0 6-9 13-9M2 19c9 0 8-9 15-9"/><circle cx="19" cy="6" r="2"/>',
    link: '<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',
    gauge: '<path d="M4 19a10 10 0 1 1 16 0M12 14l4-5"/><circle cx="12" cy="14" r="1"/>',
    activity: '<path d="M2 12h4l3 8 6-16 3 8h4"/>',
    chart: '<path d="M3 3v18h18M7 16v-4M12 16V8M17 16v-7"/>',
    home: '<path d="M3 11l9-8 9 8M5 10v11h14V10M10 21v-6h4v6"/>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
    chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    disc: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/>',
    shield: '<path d="M12 2l8 3v6c0 5-3.500 9-8 11-4.500-2-8-6-8-11V5zM9 12l2 2 4-4"/>',
    zap: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14-5L3 9M3 4v5h5M4 13a8 8 0 0 0 14 5l3-3M21 20v-5h-5"/>',
    code: '<path d="M8 6l-6 6 6 6M16 6l6 6-6 6M14 3l-4 18"/>',
    terminal: '<path d="M4 17l6-5-6-5M12 19h8"/>',
    spark: '<path d="M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2zM19 3v4M17 5h4"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    book: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
    folder: '<path d="M3 5h6l2 3h10v11H3z"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="M10 8l6 4-6 4z"/>',
    game: '<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 10v5M4.500 12.500h5M16 11h.01M18 14h.01"/>',
    check: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 12l3 3 5-6"/>',
    users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 4a4 4 0 0 1 0 8M18 15a7 7 0 0 1 4 6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 7 9-7"/>',
    whatsapp: '<path d="M3 21l1.500-4.500A9 9 0 1 1 8 19.500z"/><path d="M9 8c-1 4 3 8 7 7l1-2-3-1-1 1c-1.500-.500-2.500-1.500-3-3l1-1-1-2z"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.500 6.500h.01"/>',
    facebook: '<path d="M15 3h-2a4 4 0 0 0-4 4v3H6v4h3v7h4v-7h3l1-4h-4V7.500c0-.800.700-1.500 1.500-1.500H17V3z"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v6M8 7.500h.01M12 17v-6M12 13.500a2.500 2.500 0 0 1 5 0V17"/>',
    github: '<path d="M9 19c-4 1.500-4-2-6-2.500M15 22v-3.500c0-1 .100-1.500-.500-2 3-.300 6-1.500 6-6.500a5 5 0 0 0-1.300-3.500 4.600 4.600 0 0 0-.100-3.500s-1.100-.300-3.600 1.400a12 12 0 0 0-6.500 0C6.500 2.700 5.400 3 5.400 3a4.600 4.600 0 0 0-.100 3.500A5 5 0 0 0 4 10c0 5 3 6.200 6 6.500-.600.500-.600 1.200-.500 2V22"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M19 5l-1.500 1.500M6.500 17.500L5 19"/>',
    moon: '<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    up: '<path d="M12 20V4M5 11l7-7 7 7"/>',
    down: '<path d="M12 4v16M5 13l7 7 7-7"/>',
    left: '<path d="M15 5l-7 7 7 7"/>',
    right: '<path d="M9 5l7 7-7 7"/>',
    download: '<path d="M12 3v12M7 11l5 5 5-5M4 20h16"/>'
  };
  window.icon = function (name) {
    return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (P[name] || P.spark) + "</svg>";
  };
})();
