/**
 * Loads the structure atlas from this same folder (neuronatlas/) so day/night edits work
 * without waiting on GitHub Pages. Theme sync uses the iframe's origin for postMessage.
 */
(function () {
  var iframe = document.getElementById("atlas-full-embed");
  if (!iframe) return;

  var BASE = new URL("neuronatlas/", window.location.href).href;

  function embedOrigin() {
    try {
      return new URL(BASE).origin;
    } catch (e) {
      return window.location.origin;
    }
  }

  function embedSrc() {
    try {
      var u = new URL("index.html", BASE);
      var th = document.documentElement.getAttribute("data-theme") === "day" ? "day" : "night";
      u.searchParams.set("theme", th);
      return u.toString();
    } catch (err) {
      return BASE + "index.html";
    }
  }

  function postThemeToEmbed() {
    try {
      if (!iframe.contentWindow) return;
      var theme = document.documentElement.getAttribute("data-theme") === "day" ? "day" : "night";
      iframe.contentWindow.postMessage(
        { source: "neyron-parent", type: "theme", theme: theme },
        embedOrigin()
      );
    } catch (err) {}
  }

  function postLangToEmbed() {
    try {
      if (!iframe.contentWindow) return;
      var lang = document.documentElement.lang === "az" ? "az" : "en";
      iframe.contentWindow.postMessage(
        { source: "neyron-parent", type: "lang", lang: lang },
        embedOrigin()
      );
    } catch (err) {}
  }

  function syncEmbedFromParent() {
    postThemeToEmbed();
    postLangToEmbed();
  }

  window.__neyronPostStructuresTheme = postThemeToEmbed;
  window.__neyronPostStructuresLang = postLangToEmbed;

  iframe.addEventListener("load", syncEmbedFromParent);
  iframe.src = embedSrc();
})();
