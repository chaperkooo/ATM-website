// ATM — szablon offline. Bez bibliotek; strona działa też bez JavaScriptu.
(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  // Menu na telefonie
  var toggle = $(".top__toggle"), menu = $("#menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "Zamknij" : "Menu";
    });
  }

  // Filtry listy zawiasów
  var filter = $("[data-filter]");
  if (filter) {
    var cards = $$("[data-products] .pcard");
    var count = $("[data-count]"), empty = $("[data-empty]");
    var apply = function () {
      var serie = $$("input[name=seria]:checked", filter).map(function (i) { return i.value; });
      var cichy = $("input[name=cichy]", filter).checked;
      var shown = 0;
      cards.forEach(function (c) {
        var ok = (!serie.length || serie.indexOf(c.dataset.seria) > -1) && (!cichy || c.dataset.cichy === "1");
        c.hidden = !ok;
        if (ok) shown++;
      });
      count.textContent = shown;
      empty.hidden = shown > 0;
    };
    filter.addEventListener("change", apply);
    filter.addEventListener("reset", function () { setTimeout(apply, 0); });
    var clear = $("[data-clear]");
    if (clear) clear.addEventListener("click", function () { filter.reset(); });
  }

  // Filtr partnerów
  var pf = $("[data-partners-filter]");
  if (pf) {
    var items = $$("[data-partners] .partner"), pEmpty = $("[data-partners-empty]");
    var applyP = function () {
      var kraj = ($("input[name=kraj]:checked", pf) || {}).value;
      var miasto = $("input[name=miasto]", pf).value.trim().toLowerCase();
      var st = $$("input[name=status]:checked", pf).map(function (i) { return i.value; });
      var shown = 0;
      items.forEach(function (p) {
        var ok = p.dataset.kraj === kraj && (!miasto || p.dataset.miasto.indexOf(miasto) > -1) && (!st.length || st.indexOf(p.dataset.status) > -1);
        p.hidden = !ok;
        if (ok) shown++;
      });
      pEmpty.hidden = shown > 0;
    };
    pf.addEventListener("input", applyP);
    pf.addEventListener("change", applyP);
    pf.addEventListener("submit", function (e) { e.preventDefault(); });
    applyP();
  }

  // Galeria produktu
  var gal = $("[data-gallery]");
  if (gal) {
    var main = $(".gallery__main img", gal);
    $$("button[data-src]", gal).forEach(function (b) {
      b.addEventListener("click", function () {
        main.src = b.dataset.src;
        main.alt = b.dataset.alt;
        $$("button[data-src]", gal).forEach(function (x) { x.removeAttribute("aria-current"); });
        b.setAttribute("aria-current", "true");
      });
    });
  }

  // Formularz zapytania: walidacja + wiadomość e-mail (offline)
  var form = $("[data-form]");
  if (form) {
    var params = new URLSearchParams(location.search);
    if (params.get("produkt")) form.produkt.value = params.get("produkt");
    var fields = [
      [form.email, "err-email", function (el) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()); }],
      [form.tresc, "err-tresc", function (el) { return el.value.trim().length > 0; }],
      [form.rodo, "err-rodo", function (el) { return el.checked; }],
    ];
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var first = null;
      fields.forEach(function (f) {
        var ok = f[2](f[0]);
        f[0].setAttribute("aria-invalid", String(!ok));
        document.getElementById(f[1]).hidden = ok;
        if (!ok && !first) first = f[0];
      });
      if (first) { first.focus(); return; }
      var body = [
        "Imię i nazwisko: " + form.imie.value,
        "Firma: " + form.firma.value,
        "E-mail: " + form.email.value,
        "Telefon: " + form.telefon.value,
        "Produkt: " + form.produkt.value,
        "",
        form.tresc.value,
      ].join("\n");
      location.href = "mailto:kontakt@atm.test?subject=" + encodeURIComponent(form.temat.value + (form.produkt.value ? " — " + form.produkt.value : "")) + "&body=" + encodeURIComponent(body);
      $("[data-ok]").hidden = false;
    });
  }
})();
