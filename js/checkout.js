(function () {
  var cfg = window.LICOES_CONFIG || {};
  var PLACEHOLDER = "API_BASE_AQUI";
  var errorEl = document.getElementById("checkout-error");
  var emailEl = document.getElementById("checkout-email");
  var form = document.getElementById("checkout-form");
  var buttons = document.querySelectorAll("[data-checkout]");
  var defaultLabels = {};

  buttons.forEach(function (btn) {
    defaultLabels[btn.getAttribute("data-sku")] = btn.textContent.trim();
  });

  function showError(msg) {
    if (!errorEl) return;
    errorEl.textContent = msg;
    errorEl.hidden = false;
    errorEl.focus();
  }

  function clearError() {
    if (!errorEl) return;
    errorEl.textContent = "";
    errorEl.hidden = true;
  }

  function setLoading(btn, loading) {
    var sku = btn.getAttribute("data-sku");
    if (loading) {
      btn.disabled = true;
      btn.setAttribute("aria-busy", "true");
      btn.textContent = "Abrindo o pagamento…";
    } else {
      btn.disabled = false;
      btn.removeAttribute("aria-busy");
      btn.textContent = defaultLabels[sku] || "Comprar";
    }
  }

  function setAllDisabled(disabled) {
    buttons.forEach(function (b) {
      if (disabled) {
        b.disabled = true;
      } else if (b.getAttribute("aria-busy") !== "true") {
        b.disabled = false;
      }
    });
  }

  if (cfg.mlUrl) {
    document.querySelectorAll("[data-ml]").forEach(function (a) {
      a.href = cfg.mlUrl;
    });
  }

  if (cfg.products) {
    Object.keys(cfg.products).forEach(function (sku) {
      var product = cfg.products[sku];
      if (!product || !product.priceLabel) return;
      document.querySelectorAll('[data-price="' + sku + '"]').forEach(function (el) {
        el.textContent = product.priceLabel;
      });
    });
  }

  function friendlyNetworkMessage(err) {
    var msg = err && err.message ? err.message : "";
    if (err && err.name === "AbortError") {
      return "O servidor de pagamento demorou para responder. Tente de novo em alguns minutos.";
    }
    if (/Failed to fetch|NetworkError|Load failed|network/i.test(msg)) {
      return "Não conseguimos falar com o servidor de pagamento. Verifique sua conexão e tente novamente.";
    }
    return msg || "Falha de conexão. Verifique sua internet e tente novamente.";
  }

  async function startCheckout(sku, btn) {
    clearError();
    var base = (cfg.checkoutApiBase || "").replace(/\/$/, "");
    if (!base || base.indexOf(PLACEHOLDER) !== -1) {
      showError("O checkout digital ainda não está configurado. O livro impresso segue à venda no Mercado Livre.");
      return;
    }

    var email = emailEl && emailEl.value ? emailEl.value.trim() : "";
    if (!email) {
      showError("Informe o e-mail para receber o download e poder recuperar a compra depois.");
      if (emailEl) emailEl.focus();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showError("Esse e-mail não parece válido. Confira e tente de novo.");
      if (emailEl) emailEl.focus();
      return;
    }

    var body = { sku: sku, email: email };

    setLoading(btn, true);
    setAllDisabled(true);

    var ctrl = new AbortController();
    var timer = setTimeout(function () {
      ctrl.abort();
    }, 20000);

    try {
      var res = await fetch(base + "/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(body),
        signal: ctrl.signal
      });

      var data = null;
      try {
        data = await res.json();
      } catch (e) {
        data = null;
      }

      if (!res.ok) {
        var apiMsg = (data && (data.message || data.error || data.detail)) || "";
        throw new Error(apiMsg || "Não foi possível iniciar o pagamento (HTTP " + res.status + ").");
      }

      var url = (data && (data.init_point || data.sandbox_init_point || data.initPoint || data.checkout_url)) || "";
      if (!url) {
        throw new Error("A API não retornou o link de pagamento. Tente de novo em instantes.");
      }
      window.location.href = url;
    } catch (err) {
      showError(friendlyNetworkMessage(err));
      setLoading(btn, false);
      setAllDisabled(false);
    } finally {
      clearTimeout(timer);
    }
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var sku = btn.getAttribute("data-sku");
      if (!sku || btn.getAttribute("aria-busy") === "true") return;
      startCheckout(sku, btn);
    });
  });

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
    });
  }

  document.querySelectorAll(".nav-mobile a").forEach(function (link) {
    link.addEventListener("click", function () {
      var menu = link.closest("details");
      if (menu) menu.removeAttribute("open");
    });
  });
})();
