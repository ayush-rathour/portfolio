// Google Analytics. Skipped on localhost so testing stays out of the stats.
(() => {
  if (["localhost", "127.0.0.1", ""].includes(location.hostname)) return;
  const id = "G-8RCQ5DT2B3";
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag("js", new Date());
  gtag("config", id);
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
  document.head.appendChild(s);
})();
