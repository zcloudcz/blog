/*
 * Cookie consent banner + Google Consent Mode v2 + outbound product click tracking.
 * The consent defaults (all denied) and gtag config are inline in <head> of every page;
 * this file only shows the banner, stores the choice and sends consent updates.
 * Choice is stored in localStorage "consent.v1" as {"analytics":true|false,"ts":"ISO date"}.
 * Script attributes: data-privacy-cs, data-privacy-en = privacy policy URLs.
 */
(function () {
  "use strict";
  var KEY = "consent.v1";
  var script = document.currentScript;
  var lang = (document.documentElement.lang || "cs").toLowerCase().indexOf("en") === 0 ? "en" : "cs";
  var privacy = (script && script.getAttribute("data-privacy-" + lang)) || (lang === "en" ? "https://zcloud.cz/en/privacy/" : "https://zcloud.cz/soukromi/");
  var T = {
    cs: {
      label: "Souhlas s cookies",
      text: "Návštěvnost měříme přes Google Analytics, cookies uložíme jen s vaším souhlasem.",
      more: "Zásady ochrany soukromí",
      accept: "Přijmout vše",
      reject: "Jen nezbytné"
    },
    en: {
      label: "Cookie consent",
      text: "We measure traffic with Google Analytics and set its cookies only with your consent.",
      more: "Privacy policy",
      accept: "Accept all",
      reject: "Only necessary"
    }
  }[lang];

  // Product sites whose clicks are tracked as "outbound_product".
  var PRODUCT_HOSTS = ["fakvio.cz", "keliqo.com", "jaychat.app", "deskshare.zcloud.cz", "drive.zcloud.cz", "pdf.zcloud.cz"];
  var PRODUCT_PATHS = [["wordpress.org", "/plugins/keliqo"]];

  function gtag() {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(arguments);
  }

  function read() {
    try {
      var c = JSON.parse(localStorage.getItem(KEY) || "null");
      return c && typeof c.analytics === "boolean" ? c : null;
    } catch (e) {
      return null;
    }
  }

  function clearGaCookies() {
    var parts = location.hostname.split(".");
    var domains = ["", location.hostname];
    for (var i = parts.length - 2; i >= 0; i--) domains.push("." + parts.slice(i).join("."));
    document.cookie.split(";").forEach(function (c) {
      var name = c.split("=")[0].trim();
      if (name === "_ga" || name.indexOf("_ga_") === 0 || name === "_gid") {
        domains.forEach(function (d) {
          document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + (d ? "; domain=" + d : "");
        });
      }
    });
  }

  function save(granted) {
    try {
      localStorage.setItem(KEY, JSON.stringify({ analytics: granted, ts: new Date().toISOString() }));
    } catch (e) { /* private mode: choice lasts for this page only */ }
    var v = granted ? "granted" : "denied";
    gtag("consent", "update", { ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v });
    if (!granted) clearGaCookies();
  }

  var banner = null;

  function hide() {
    if (banner) banner.hidden = true;
  }

  function show() {
    if (!banner) {
      banner = document.createElement("div");
      banner.className = "cc-banner";
      banner.setAttribute("role", "region");
      banner.setAttribute("aria-label", T.label);
      var p = document.createElement("p");
      p.appendChild(document.createTextNode(T.text + " "));
      var a = document.createElement("a");
      a.href = privacy;
      a.textContent = T.more;
      p.appendChild(a);
      var actions = document.createElement("div");
      actions.className = "cc-actions";
      [["accept", T.accept, true], ["reject", T.reject, false]].forEach(function (b) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cc-btn";
        btn.setAttribute("data-cc", b[0]);
        btn.textContent = b[1];
        btn.addEventListener("click", function () {
          save(b[2]);
          hide();
        });
        actions.appendChild(btn);
      });
      banner.appendChild(p);
      banner.appendChild(actions);
      document.body.appendChild(banner);
    }
    banner.hidden = false;
  }

  function isProduct(url) {
    var host = url.hostname.replace(/^www\./, "");
    for (var i = 0; i < PRODUCT_HOSTS.length; i++) {
      var h = PRODUCT_HOSTS[i];
      if (host === h || host.slice(-(h.length + 1)) === "." + h) return true;
    }
    for (var j = 0; j < PRODUCT_PATHS.length; j++) {
      if (host === PRODUCT_PATHS[j][0] && url.pathname.indexOf(PRODUCT_PATHS[j][1]) === 0) return true;
    }
    return false;
  }

  document.addEventListener("click", function (e) {
    var el = e.target;
    var settings = el && el.closest ? el.closest("[data-cookie-settings]") : null;
    if (settings) {
      e.preventDefault();
      show();
      var first = banner.querySelector("button");
      if (first) first.focus();
      return;
    }
    var link = el && el.closest ? el.closest("a[href]") : null;
    if (!link) return;
    var url;
    try { url = new URL(link.href, location.href); } catch (err) { return; }
    if (isProduct(url)) {
      gtag("event", "outbound_product", { link_url: url.href, link_domain: url.hostname });
    }
  }, true);

  function init() {
    if (!read()) show();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
