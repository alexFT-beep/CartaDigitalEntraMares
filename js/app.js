(function () {
  "use strict";

  const CONFIG = window.ENTRE_MARES_CONFIG || {};
  const MENU = Array.isArray(window.ENTRE_MARES_MENU) ? window.ENTRE_MARES_MENU : [];
  const STORAGE_KEY = "entre_mares_cart_v1";

  const state = {
    activeCategory: "all",
    subFilters: {},
    modality: "delivery",
    cart: []
  };

  let closeCartTimer = null;

  // Caché en memoria para precargar imágenes y lograr cambios de variante instantáneos
  const imageCache = new Map();

  function preloadImage(src) {
    if (typeof src !== "string") return;
    const clean = src.trim();
    if (!clean || imageCache.has(clean)) return;
    const img = new Image();
    img.decoding = "async";
    img.src = clean;
    imageCache.set(clean, img);
  }

  function preloadAllMenuImages() {
    const variantUrls = [];
    const baseUrls = [];

    MENU.forEach(function (cat) {
      if (!cat || !Array.isArray(cat.platos)) return;
      cat.platos.forEach(function (plato) {
        if (!plato) return;
        if (typeof plato.imagen === "string" && plato.imagen.trim() !== "") {
          baseUrls.push(plato.imagen.trim());
        }
        if (Array.isArray(plato.variantes)) {
          plato.variantes.forEach(function (v) {
            if (!v) return;
            if (typeof v.imagen === "string" && v.imagen.trim() !== "") {
              variantUrls.push(v.imagen.trim());
            }
            if (typeof v.imagenCremolada === "string" && v.imagenCremolada.trim() !== "") {
              variantUrls.push(v.imagenCremolada.trim());
            }
          });
        }
      });
    });

    // Prioridad 1: todas las imágenes de variantes para cambio instantáneo al hacer clic
    variantUrls.forEach(preloadImage);

    // Prioridad 2: resto de imágenes de la carta en segundo plano cuando el navegador esté libre
    const scheduleBase = function () {
      baseUrls.forEach(preloadImage);
    };
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(scheduleBase, { timeout: 1500 });
    } else {
      window.setTimeout(scheduleBase, 250);
    }
  }

  // Referencias DOM
  const dom = {
    body: document.body,
    pageLoader: document.getElementById("page-loader"),
    appShell: document.getElementById("app-shell"),
    floatingControls: document.getElementById("floating-controls"),
    floatingLogo: document.getElementById("floating-logo"),
    floatingWhatsapp: document.getElementById("floating-whatsapp"),
    floatingCartBtn: document.getElementById("floating-cart-btn"),
    cartBadge: document.getElementById("cart-badge"),
    categoriesNav: document.getElementById("categories-nav"),
    categoriesBar: document.getElementById("categories-bar"),
    navProgress: document.getElementById("nav-progress"),
    menuCatalog: document.getElementById("menu-catalog"),
    socialLinks: document.getElementById("social-links"),
    footerInfo: document.getElementById("footer-info"),
    cartBackdrop: document.getElementById("cart-backdrop"),
    cartDrawer: document.getElementById("cart-drawer"),
    cartCloseBtn: document.getElementById("cart-close-btn"),
    cartHeaderCount: document.getElementById("cart-header-count"),
    cartClearBtn: document.getElementById("cart-clear-btn"),
    cartItemsList: document.getElementById("cart-items-list"),
    cartEmptyError: document.getElementById("cart-empty-error"),
    modalityButtons: document.querySelectorAll(".delivery-option"),
    customerDataHeading: document.getElementById("customer-data-heading"),
    deliveryAddressFields: document.getElementById("delivery-address-fields"),
    orderForm: document.getElementById("order-form"),
    customerName: document.getElementById("customer-name"),
    customerPhone: document.getElementById("customer-phone"),
    customerAddress: document.getElementById("customer-address"),
    customerReference: document.getElementById("customer-reference"),
    paymentMethodsGrid: document.getElementById("payment-methods-grid"),
    paymentMethod: document.getElementById("payment-method"),
    orderNotes: document.getElementById("order-notes"),
    errorCustomerName: document.getElementById("error-customer-name"),
    errorCustomerPhone: document.getElementById("error-customer-phone"),
    errorCustomerAddress: document.getElementById("error-customer-address"),
    cartInfoNoteText: document.getElementById("cart-info-note-text"),
    summarySubtotal: document.getElementById("summary-subtotal"),
    summaryTotal: document.getElementById("summary-total"),
    summaryDisclaimer: document.getElementById("summary-disclaimer")
  };

  /* ========================================================================
     UTILIDADES
     ======================================================================== */

  function hasValidPrice(value) {
    return value !== null && value !== undefined && value !== "" && Number.isFinite(Number(value));
  }

  function formatPrice(value) {
    const num = Number(value);
    if (!Number.isFinite(num)) return "0.00";
    return num.toFixed(2);
  }

  function formatPriceLabel(value) {
    return hasValidPrice(value) ? "S/ " + formatPrice(value) : "Por confirmar";
  }

  function formatCartTotalLabel(subtotal, hasPending) {
    if (!hasPending) return "S/ " + formatPrice(subtotal);
    if (subtotal > 0) return "S/ " + formatPrice(subtotal) + " + por confirmar";
    return "Por confirmar";
  }

  function buildWhatsAppUrl(text) {
    const phone = String(CONFIG.WHATSAPP_NUMBER || "").replace(/\D/g, "");
    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
    } catch (_) {
      // Ignorar si localStorage no está disponible
    }
  }

  function resolveCartImageFromKey(key) {
    if (typeof key !== "string") return "";
    const parts = key.split("::");
    const platoKey = parts[0] || "";
    const varName = parts[1] || "";
    const presName = parts[2] || "";
    const isCrem = presName.toLowerCase().includes("cremolada");

    for (let i = 0; i < MENU.length; i++) {
      const cat = MENU[i];
      if (!cat || !Array.isArray(cat.platos)) continue;
      for (let j = 0; j < cat.platos.length; j++) {
        const p = cat.platos[j];
        if (!p) continue;
        if (String(p.id || p.nombre) !== platoKey) continue;
        if (varName && Array.isArray(p.variantes)) {
          const v = p.variantes.find(function (opt) {
            return opt && String(opt.nombre) === varName;
          });
          if (v) {
            if (isCrem && typeof v.imagenCremolada === "string" && v.imagenCremolada.trim() !== "") {
              return v.imagenCremolada.trim();
            }
            if (typeof v.imagen === "string" && v.imagen.trim() !== "") {
              return v.imagen.trim();
            }
          }
        }
        return typeof p.imagen === "string" ? p.imagen.trim() : "";
      }
    }
    return "";
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed
        .filter(
          (item) =>
            item &&
            typeof item.key === "string" &&
            typeof item.nombre === "string" &&
            (item.precio === null || Number.isFinite(Number(item.precio))) &&
            Number.isInteger(item.cantidad) &&
            item.cantidad > 0
        )
        .map(function (item) {
          const resolved = resolveCartImageFromKey(item.key);
          return {
            key: item.key,
            nombre: item.nombre,
            precio: item.precio,
            cantidad: item.cantidad,
            imagen:
              resolved ||
              (typeof item.imagen === "string" ? item.imagen.trim() : "")
          };
        });
    } catch (_) {
      return [];
    }
  }

  /* ========================================================================
     ANIMACIONES DE NAVEGACIÓN Y REPOSICIONAMIENTO DE SCROLL
     ======================================================================== */

  function prefersReducedMotion() {
    return (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function triggerNavProgress() {
    if (!dom.navProgress) return;
    dom.navProgress.classList.remove("is-running");
    void dom.navProgress.offsetWidth;
    dom.navProgress.classList.add("is-running");
  }

  function getStickyOffset() {
    return dom.categoriesNav ? dom.categoriesNav.offsetHeight + 8 : 12;
  }

  function getElementScrollTarget(el) {
    if (!el) return 0;
    return Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY - getStickyOffset()));
  }

  function scrollWindowTo(topPx) {
    window.scrollTo({
      top: Math.max(0, topPx),
      behavior: prefersReducedMotion() ? "auto" : "smooth"
    });
  }

  function centerChipHorizontally(container, chip) {
    if (!container || !chip) return;
    const targetLeft =
      chip.offsetLeft - container.clientWidth / 2 + chip.offsetWidth / 2;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: prefersReducedMotion() ? "auto" : "smooth"
    });
  }

  function triggerCartBadgeBump() {
    if (!dom.cartBadge || dom.cartBadge.hidden) return;
    dom.cartBadge.classList.remove("is-bump");
    void dom.cartBadge.offsetWidth;
    dom.cartBadge.classList.add("is-bump");
  }

  /* ========================================================================
     CATEGORÍAS, SUBFILTROS Y CATÁLOGO DE LA CARTA
     ======================================================================== */

  function getTotalCatalogCount() {
    return MENU.reduce(function (acc, cat) {
      return acc + (cat && Array.isArray(cat.platos) ? cat.platos.length : 0);
    }, 0);
  }

  function renderCategoriesBar() {
    dom.categoriesBar.innerHTML = "";
    const frag = document.createDocumentFragment();

    const allBtn = createCategoryChip(
      "all",
      "Todo",
      getTotalCatalogCount(),
      state.activeCategory === "all"
    );
    frag.appendChild(allBtn);

    MENU.forEach(function (category) {
      if (!category || !category.nombre) return;
      const catId = String(category.id || category.nombre);
      const count = Array.isArray(category.platos) ? category.platos.length : 0;
      const chip = createCategoryChip(
        catId,
        category.nombre,
        count,
        state.activeCategory === catId
      );
      frag.appendChild(chip);
    });

    dom.categoriesBar.appendChild(frag);

    const activeChip = dom.categoriesBar.querySelector(".category-chip.is-active");
    if (activeChip) {
      centerChipHorizontally(dom.categoriesBar, activeChip);
    }
  }

  function createCategoryChip(id, label, count, isActive) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "category-chip" + (isActive ? " is-active" : "");
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", isActive ? "true" : "false");

    const textSpan = document.createElement("span");
    textSpan.textContent = label;
    btn.appendChild(textSpan);

    if (Number.isFinite(count) && count > 0) {
      const countSpan = document.createElement("span");
      countSpan.className = "chip-count";
      countSpan.textContent = String(count);
      btn.appendChild(countSpan);
    }

    btn.addEventListener("click", function () {
      const catalogStartBefore = getElementScrollTarget(dom.menuCatalog);
      const wasScrolledDown = window.scrollY > catalogStartBefore + 6;
      const categoryChanged = state.activeCategory !== id;

      if (categoryChanged) {
        state.activeCategory = id;
        if (id !== "all") {
          state.subFilters[id] = "all";
        }
        triggerNavProgress();
        renderCategoriesBar();
        renderCatalog();
      }

      if (wasScrolledDown) {
        requestAnimationFrame(function () {
          scrollWindowTo(getElementScrollTarget(dom.menuCatalog));
        });
      }
    });

    return btn;
  }

  function getFilteredPlatos(category, filterId) {
    const list = Array.isArray(category.platos) ? category.platos : [];
    if (!filterId || filterId === "all") return list;
    return list.filter(function (plato) {
      return plato && plato.subcategoria === filterId;
    });
  }

  function populateSectionGrid(grid, countLabelEl, category, activeFilterId) {
    grid.innerHTML = "";
    const filtered = getFilteredPlatos(category, activeFilterId);
    grid.dataset.count = String(filtered.length);

    if (countLabelEl) {
      countLabelEl.textContent =
        filtered.length === 1 ? "1 opción" : filtered.length + " opciones";
    }

    const frag = document.createDocumentFragment();
    filtered.forEach(function (plato, index) {
      if (!plato || !plato.nombre) return;
      frag.appendChild(createDishCard(plato, index));
    });
    grid.appendChild(frag);
  }

  function renderCatalog() {
    dom.menuCatalog.innerHTML = "";

    const validCategories = MENU.filter(function (cat) {
      return cat && Array.isArray(cat.platos) && cat.platos.length > 0;
    });

    if (validCategories.length === 0) {
      const emptyBox = document.createElement("section");
      emptyBox.className = "menu-empty-state";

      const title = document.createElement("h2");
      title.className = "menu-empty-title";
      title.textContent = "CARTA EN ACTUALIZACIÓN";

      const text = document.createElement("p");
      text.className = "menu-empty-text";
      text.textContent =
        "Aún no se han cargado los platos de la carta. Muy pronto podrás revisar nuestras opciones y hacer tu pedido por aquí.";

      emptyBox.appendChild(title);
      emptyBox.appendChild(text);
      dom.menuCatalog.appendChild(emptyBox);
      return;
    }

    const categoriesToRender =
      state.activeCategory === "all"
        ? validCategories
        : validCategories.filter(function (cat) {
            return String(cat.id || cat.nombre) === state.activeCategory;
          });

    const catalogFrag = document.createDocumentFragment();

    categoriesToRender.forEach(function (category) {
      const catId = String(category.id || category.nombre);
      const activeSubFilter = state.subFilters[catId] || "all";

      const section = document.createElement("section");
      section.className = "category-section";
      section.id = "cat-" + catId.toLowerCase().replace(/\s+/g, "-");

      const header = document.createElement("div");
      header.className = "section-header";

      const titleRow = document.createElement("div");
      titleRow.className = "section-title-row";

      const heading = document.createElement("h2");
      heading.className = "category-heading";
      heading.textContent = category.nombre;

      const countLabel = document.createElement("span");
      countLabel.className = "section-count-label";

      titleRow.appendChild(heading);
      titleRow.appendChild(countLabel);
      header.appendChild(titleRow);

      const grid = document.createElement("div");
      grid.className = "dishes-grid";

      if (Array.isArray(category.filtros) && category.filtros.length > 1) {
        const subfiltersBar = document.createElement("div");
        subfiltersBar.className = "section-subfilters";
        subfiltersBar.setAttribute("role", "tablist");
        subfiltersBar.setAttribute("aria-label", "Filtrar " + category.nombre);

        category.filtros.forEach(function (filtro) {
          if (!filtro || !filtro.id || !filtro.nombre) return;
          const matchCount = getFilteredPlatos(category, filtro.id).length;
          if (filtro.id !== "all" && matchCount === 0) return;

          const pill = document.createElement("button");
          pill.type = "button";
          const isPillActive = activeSubFilter === filtro.id;
          pill.className = "subfilter-pill" + (isPillActive ? " is-active" : "");
          pill.dataset.filterId = filtro.id;
          pill.setAttribute("role", "tab");
          pill.setAttribute("aria-selected", isPillActive ? "true" : "false");

          const nameSpan = document.createElement("span");
          nameSpan.textContent = filtro.nombre;
          pill.appendChild(nameSpan);

          const numSpan = document.createElement("span");
          numSpan.className = "subfilter-count";
          numSpan.textContent = "(" + matchCount + ")";
          pill.appendChild(numSpan);

          pill.addEventListener("click", function () {
            const sectionStartBefore = getElementScrollTarget(section);
            const wasBelowSectionTop = window.scrollY > sectionStartBefore + 12;

            if (state.subFilters[catId] === filtro.id) {
              if (wasBelowSectionTop) scrollWindowTo(sectionStartBefore);
              return;
            }

            state.subFilters[catId] = filtro.id;
            triggerNavProgress();

            subfiltersBar.querySelectorAll(".subfilter-pill").forEach(function (p) {
              const active = p.dataset.filterId === filtro.id;
              p.classList.toggle("is-active", active);
              p.setAttribute("aria-selected", active ? "true" : "false");
            });

            centerChipHorizontally(subfiltersBar, pill);
            populateSectionGrid(grid, countLabel, category, filtro.id);

            if (wasBelowSectionTop) {
              requestAnimationFrame(function () {
                scrollWindowTo(getElementScrollTarget(section));
              });
            }
          });

          subfiltersBar.appendChild(pill);
        });

        header.appendChild(subfiltersBar);
      }

      populateSectionGrid(grid, countLabel, category, activeSubFilter);

      section.appendChild(header);
      section.appendChild(grid);
      catalogFrag.appendChild(section);
    });

    dom.menuCatalog.appendChild(catalogFrag);
  }

  function createDishCard(plato, index) {
    const card = document.createElement("article");
    card.className = "dish-card";
    card.style.setProperty("--stagger", Math.min(Number(index) || 0, 8) * 28 + "ms");

    // Espacio de imagen: vacío si no existe URL real
    const media = document.createElement("div");
    media.className = "dish-media";
    let mediaImg = null;
    let switchTimer = null;

    const hasVariants = Array.isArray(plato.variantes) && plato.variantes.length > 0;
    let selectedVariant = hasVariants ? plato.variantes[0] : null;

    if (typeof plato.imagen === "string" && plato.imagen.trim() !== "") {
      mediaImg = document.createElement("img");
      mediaImg.src = plato.imagen.trim();
      mediaImg.alt = plato.nombre;
      mediaImg.decoding = "async";
      mediaImg.loading = hasVariants || (Number(index) || 0) < 4 ? "eager" : "lazy";

      if (plato.imagenAjuste === "contain") {
        mediaImg.className = "is-contain";
      } else if (plato.imagenAjuste === "cover") {
        media.classList.add("is-cover");
      }

      if (!mediaImg.complete) {
        media.classList.add("is-loading");
        const clearLoading = function () {
          media.classList.remove("is-loading");
        };
        mediaImg.addEventListener("load", clearLoading, { once: true });
        mediaImg.addEventListener("error", clearLoading, { once: true });
      }

      media.appendChild(mediaImg);
    }

    card.appendChild(media);

    const body = document.createElement("div");
    body.className = "dish-body";

    const nameEl = document.createElement("h3");
    nameEl.className = "dish-name";
    nameEl.textContent = plato.nombre;
    body.appendChild(nameEl);

    if (typeof plato.descripcion === "string" && plato.descripcion.trim() !== "") {
      const descEl = document.createElement("p");
      descEl.className = "dish-description";
      descEl.textContent = plato.descripcion.trim();
      body.appendChild(descEl);
    }

    const hasPresentations =
      Array.isArray(plato.presentaciones) && plato.presentaciones.length > 0;
    let selectedPresentation = hasPresentations ? plato.presentaciones[0] : null;

    function getCurrentUnitPrice() {
      const baseRaw = selectedVariant ? selectedVariant.precio : plato.precio;
      if (!hasValidPrice(baseRaw)) return null;
      const extra = selectedPresentation ? Number(selectedPresentation.adicional || 0) : 0;
      return Number(baseRaw) + (Number.isFinite(extra) ? extra : 0);
    }

    function getCurrentImageSrc() {
      const isCremolada =
        selectedPresentation &&
        String(selectedPresentation.nombre || "").toLowerCase().includes("cremolada");

      if (
        isCremolada &&
        selectedVariant &&
        typeof selectedVariant.imagenCremolada === "string" &&
        selectedVariant.imagenCremolada.trim() !== ""
      ) {
        return selectedVariant.imagenCremolada.trim();
      }
      if (
        selectedVariant &&
        typeof selectedVariant.imagen === "string" &&
        selectedVariant.imagen.trim() !== ""
      ) {
        return selectedVariant.imagen.trim();
      }
      if (typeof plato.imagen === "string" && plato.imagen.trim() !== "") {
        return plato.imagen.trim();
      }
      return "";
    }

    function updateDisplayedImage() {
      if (!mediaImg) return;
      const nextSrc = getCurrentImageSrc();

      if (nextSrc) {
        preloadImage(nextSrc);
        if (mediaImg.getAttribute("src") !== nextSrc) {
          if (switchTimer) window.clearTimeout(switchTimer);
          mediaImg.classList.add("is-switching");
          mediaImg.src = nextSrc;
          const finishSwitch = function () {
            mediaImg.classList.remove("is-switching");
          };
          if (mediaImg.complete) {
            switchTimer = window.setTimeout(finishSwitch, 75);
          } else {
            mediaImg.addEventListener("load", finishSwitch, { once: true });
            switchTimer = window.setTimeout(finishSwitch, 180);
          }
        }
        const labelParts = [plato.nombre];
        if (selectedVariant && selectedVariant.nombre) labelParts.push(selectedVariant.nombre);
        if (selectedPresentation && selectedPresentation.nombre) {
          labelParts.push(selectedPresentation.nombre);
        }
        mediaImg.alt = labelParts.join(" – ");
      }
    }

    const priceEl = document.createElement("span");
    priceEl.className = "dish-price";
    priceEl.textContent = formatPriceLabel(getCurrentUnitPrice());

    // VARIANTES: accesibilidad + diseño compacto
    if (hasVariants) {
      if (hasPresentations) {
        const flavorLabel = document.createElement("span");
        flavorLabel.className = "selector-group-label";
        flavorLabel.textContent = "Sabor";
        body.appendChild(flavorLabel);
      }

      const variantsWrap = document.createElement("div");

      variantsWrap.className =
        "dish-variants" + (plato.variantes.length >= 4 ? " is-compact" : "");

      variantsWrap.setAttribute("role", "group");
      variantsWrap.setAttribute("aria-label", "Opciones de " + plato.nombre);

      plato.variantes.forEach(function (variant, idx) {
        const vBtn = document.createElement("button");
        vBtn.type = "button";

        const isInitial = idx === 0;

        vBtn.className = "variant-btn" + (isInitial ? " is-selected" : "");
        vBtn.setAttribute("aria-pressed", isInitial ? "true" : "false");
        vBtn.textContent = variant.nombre;

        if (typeof variant.imagen === "string" && variant.imagen.trim() !== "") {
          preloadImage(variant.imagen);
          vBtn.addEventListener("pointerenter", function () {
            preloadImage(variant.imagen);
            if (variant.imagenCremolada) preloadImage(variant.imagenCremolada);
          });
          vBtn.addEventListener(
            "touchstart",
            function () {
              preloadImage(variant.imagen);
              if (variant.imagenCremolada) preloadImage(variant.imagenCremolada);
            },
            { passive: true }
          );
        }
        if (typeof variant.imagenCremolada === "string" && variant.imagenCremolada.trim() !== "") {
          preloadImage(variant.imagenCremolada);
        }

        vBtn.addEventListener("click", function () {
          selectedVariant = variant;
          priceEl.textContent = formatPriceLabel(getCurrentUnitPrice());
          updateDisplayedImage();

          variantsWrap.querySelectorAll(".variant-btn").forEach(function (b) {
            b.classList.remove("is-selected");
            b.setAttribute("aria-pressed", "false");
          });

          vBtn.classList.add("is-selected");
          vBtn.setAttribute("aria-pressed", "true");
        });

        variantsWrap.appendChild(vBtn);
      });

      body.appendChild(variantsWrap);
    }

    // PRESENTACIONES: ej. Líquido vs Cremolada (+ S/ 4)
    if (hasPresentations) {
      const presLabel = document.createElement("span");
      presLabel.className = "selector-group-label";
      presLabel.textContent = "Presentación";
      body.appendChild(presLabel);

      const presWrap = document.createElement("div");
      presWrap.className = "dish-presentations";
      presWrap.setAttribute("role", "group");
      presWrap.setAttribute("aria-label", "Presentación de " + plato.nombre);

      plato.presentaciones.forEach(function (pres, idx) {
        const pBtn = document.createElement("button");
        pBtn.type = "button";
        const isInitial = idx === 0;
        const extra = Number(pres.adicional || 0);

        pBtn.className = "presentation-btn" + (isInitial ? " is-selected" : "");
        pBtn.setAttribute("aria-pressed", isInitial ? "true" : "false");
        pBtn.innerHTML =
          `<span>${pres.nombre}</span>` +
          (extra > 0 ? `<small class="presentation-extra">+S/${formatPrice(extra)}</small>` : "");

        pBtn.addEventListener("click", function () {
          selectedPresentation = pres;
          priceEl.textContent = formatPriceLabel(getCurrentUnitPrice());
          updateDisplayedImage();

          presWrap.querySelectorAll(".presentation-btn").forEach(function (b) {
            b.classList.remove("is-selected");
            b.setAttribute("aria-pressed", "false");
          });

          pBtn.classList.add("is-selected");
          pBtn.setAttribute("aria-pressed", "true");
        });

        presWrap.appendChild(pBtn);
      });

      body.appendChild(presWrap);
    }

    const footer = document.createElement("div");
    footer.className = "dish-footer";
    footer.appendChild(priceEl);

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "add-to-cart-btn";

    const defaultBtnMarkup =
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span>Agregar</span>';
    const addedBtnMarkup =
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><span>Agregado</span>';

    addBtn.innerHTML = defaultBtnMarkup;
    let addedFeedbackTimer = null;

    addBtn.addEventListener("click", function () {
      const unitPrice = getCurrentUnitPrice();
      const variantName = selectedVariant ? String(selectedVariant.nombre) : "";
      const presentationName = selectedPresentation ? String(selectedPresentation.nombre) : "";
      const optionParts = [variantName, presentationName].filter(Boolean);
      const displayName =
        optionParts.length > 0 ? `${plato.nombre} (${optionParts.join(" · ")})` : plato.nombre;
      const itemKey = `${plato.id || plato.nombre}::${variantName}::${presentationName}`;

      addToCart({
        key: itemKey,
        nombre: displayName,
        precio: unitPrice,
        imagen: getCurrentImageSrc()
      });

      triggerCartBadgeBump();

      if (addedFeedbackTimer) window.clearTimeout(addedFeedbackTimer);
      addBtn.classList.add("is-added");
      addBtn.innerHTML = addedBtnMarkup;
      addedFeedbackTimer = window.setTimeout(function () {
        addBtn.classList.remove("is-added");
        addBtn.innerHTML = defaultBtnMarkup;
      }, 650);
    });

    footer.appendChild(addBtn);
    body.appendChild(footer);
    card.appendChild(body);

    return card;
  }

  /* ========================================================================
     CARRITO DE PEDIDOS
     ======================================================================== */

  function addToCart(product) {
    const existing = state.cart.find(function (item) {
      return item.key === product.key;
    });

    if (existing) {
      existing.cantidad += 1;
      if (product.imagen) existing.imagen = product.imagen;
    } else {
      state.cart.push({
        key: product.key,
        nombre: product.nombre,
        precio: product.precio,
        imagen: typeof product.imagen === "string" ? product.imagen : "",
        cantidad: 1
      });
    }

    dom.cartEmptyError.hidden = true;
    saveCart();
    renderCart();
  }

  function updateItemQuantity(key, delta) {
    const index = state.cart.findIndex(function (item) {
      return item.key === key;
    });

    if (index === -1) return;

    state.cart[index].cantidad += delta;

    if (state.cart[index].cantidad <= 0) {
      state.cart.splice(index, 1);
    }

    saveCart();
    renderCart();
  }

  function removeItem(key) {
    state.cart = state.cart.filter(function (item) {
      return item.key !== key;
    });

    saveCart();
    renderCart();
  }

  function clearCart() {
    state.cart = [];
    saveCart();
    renderCart();
  }

  function getTotalItemsCount() {
    return state.cart.reduce(function (sum, item) {
      return sum + item.cantidad;
    }, 0);
  }

  function getSubtotal() {
    return state.cart.reduce(function (sum, item) {
      if (!hasValidPrice(item.precio)) return sum;
      return sum + Number(item.precio) * item.cantidad;
    }, 0);
  }

  function hasPendingPriceItems() {
    return state.cart.some(function (item) {
      return !hasValidPrice(item.precio);
    });
  }

  function renderCart() {
    const totalCount = getTotalItemsCount();
    const subtotal = getSubtotal();
    const hasPending = hasPendingPriceItems();

    dom.cartHeaderCount.textContent = String(totalCount);

    if (totalCount > 0) {
      dom.cartBadge.textContent = String(totalCount);
      dom.cartBadge.hidden = false;
      dom.cartClearBtn.hidden = false;
    } else {
      dom.cartBadge.hidden = true;
      dom.cartClearBtn.hidden = true;
    }

    dom.cartItemsList.innerHTML = "";

    if (state.cart.length === 0) {
      const emptyMsg = document.createElement("p");
      emptyMsg.className = "cart-empty-msg";
      emptyMsg.textContent = "Tu pedido está vacío. Agrega platos desde la carta.";
      dom.cartItemsList.appendChild(emptyMsg);
    } else {
      const cartFrag = document.createDocumentFragment();
      state.cart.forEach(function (item) {
        const card = document.createElement("div");
        card.className = "cart-item-card";

        const top = document.createElement("div");
        top.className = "cart-item-top";

        const thumbSrc =
          (typeof item.imagen === "string" && item.imagen.trim()) ||
          resolveCartImageFromKey(item.key);

        if (thumbSrc) {
          const thumbWrap = document.createElement("div");
          thumbWrap.className = "cart-item-thumb";

          const thumbImg = document.createElement("img");
          thumbImg.src = thumbSrc;
          thumbImg.alt = item.nombre;
          thumbImg.decoding = "async";

          thumbWrap.appendChild(thumbImg);
          top.appendChild(thumbWrap);
        }

        const info = document.createElement("div");
        info.className = "cart-item-info";

        const name = document.createElement("p");
        name.className = "cart-item-name";
        name.textContent = item.nombre;

        const unit = document.createElement("span");
        unit.className = "cart-item-unit";

        unit.textContent = hasValidPrice(item.precio)
          ? "Precio unitario: S/ " + formatPrice(item.precio)
          : "Precio por confirmar";

        info.appendChild(name);
        info.appendChild(unit);

        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "cart-item-remove";
        removeBtn.setAttribute("aria-label", "Eliminar " + item.nombre);

        removeBtn.innerHTML =
          '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>';

        removeBtn.addEventListener("click", function () {
          removeItem(item.key);
        });

        top.appendChild(info);
        top.appendChild(removeBtn);

        const bottom = document.createElement("div");
        bottom.className = "cart-item-bottom";

        const qtyControls = document.createElement("div");
        qtyControls.className = "qty-controls";

        const minusBtn = document.createElement("button");
        minusBtn.type = "button";
        minusBtn.className = "qty-btn";
        minusBtn.textContent = "−";
        minusBtn.setAttribute("aria-label", "Disminuir cantidad de " + item.nombre);

        minusBtn.addEventListener("click", function () {
          updateItemQuantity(item.key, -1);
        });

        const qtyVal = document.createElement("span");
        qtyVal.className = "qty-value";
        qtyVal.textContent = String(item.cantidad);

        const plusBtn = document.createElement("button");
        plusBtn.type = "button";
        plusBtn.className = "qty-btn";
        plusBtn.textContent = "+";
        plusBtn.setAttribute("aria-label", "Aumentar cantidad de " + item.nombre);

        plusBtn.addEventListener("click", function () {
          updateItemQuantity(item.key, 1);
        });

        qtyControls.appendChild(minusBtn);
        qtyControls.appendChild(qtyVal);
        qtyControls.appendChild(plusBtn);

        const lineTotal = document.createElement("span");
        lineTotal.className = "cart-item-subtotal";

        lineTotal.textContent = hasValidPrice(item.precio)
          ? "S/ " + formatPrice(Number(item.precio) * item.cantidad)
          : "Por confirmar";

        bottom.appendChild(qtyControls);
        bottom.appendChild(lineTotal);

        card.appendChild(top);
        card.appendChild(bottom);

        cartFrag.appendChild(card);
      });
      dom.cartItemsList.appendChild(cartFrag);
    }

    const formattedSubtotal = formatCartTotalLabel(subtotal, hasPending);
    dom.summarySubtotal.textContent = formattedSubtotal;
    dom.summaryTotal.textContent = formattedSubtotal;
  }

  /* ========================================================================
     MODALIDAD Y PANEL DEL CARRITO
     ======================================================================== */

  function setModality(modality) {
    state.modality = modality === "recojo" ? "recojo" : "delivery";

    dom.modalityButtons.forEach(function (btn) {
      const isSelected = btn.dataset.modality === state.modality;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-checked", isSelected ? "true" : "false");
    });

    const isDelivery = state.modality === "delivery";

    dom.customerDataHeading.textContent = isDelivery ? "Datos de entrega" : "Tus datos";
    dom.deliveryAddressFields.hidden = !isDelivery;
    dom.customerAddress.required = isDelivery;

    if (!isDelivery) {
      clearFieldError(dom.customerAddress, dom.errorCustomerAddress);
    }

    if (dom.cartInfoNoteText) {
      dom.cartInfoNoteText.textContent = isDelivery
        ? "Envío y táperes se confirman por WhatsApp según el pedido y la distancia."
        : "El costo de los táperes se confirma por WhatsApp.";
    }

    dom.summaryDisclaimer.textContent = isDelivery
      ? "Envío y táperes se confirman por WhatsApp."
      : "Los táperes se confirman por WhatsApp.";
  }

  function openCart() {
    if (closeCartTimer) {
      window.clearTimeout(closeCartTimer);
      closeCartTimer = null;
    }
    dom.cartBackdrop.hidden = false;
    dom.cartDrawer.hidden = false;
    dom.body.classList.add("is-cart-open");
    dom.floatingCartBtn.setAttribute("aria-expanded", "true");

    requestAnimationFrame(function () {
      dom.cartBackdrop.classList.add("is-visible");
      dom.cartDrawer.classList.add("is-visible");
      dom.cartCloseBtn.focus();
    });
  }

  function closeCart() {
    dom.cartBackdrop.classList.remove("is-visible");
    dom.cartDrawer.classList.remove("is-visible");
    dom.body.classList.remove("is-cart-open");
    dom.floatingCartBtn.setAttribute("aria-expanded", "false");
    dom.floatingCartBtn.focus();

    if (closeCartTimer) window.clearTimeout(closeCartTimer);
    const delay = prefersReducedMotion() ? 0 : 280;
    closeCartTimer = window.setTimeout(function () {
      dom.cartBackdrop.hidden = true;
      dom.cartDrawer.hidden = true;
      closeCartTimer = null;
    }, delay);
  }

  /* ========================================================================
     VALIDACIÓN Y ENVÍO POR WHATSAPP
     ======================================================================== */

  function showFieldError(inputEl, errorEl, message) {
    inputEl.classList.add("has-error");
    errorEl.textContent = message;
    errorEl.hidden = false;
  }

  function clearFieldError(inputEl, errorEl) {
    inputEl.classList.remove("has-error");
    errorEl.textContent = "";
    errorEl.hidden = true;
  }

  function validateOrder() {
    let firstInvalidEl = null;

    if (state.cart.length === 0) {
      dom.cartEmptyError.hidden = false;
      firstInvalidEl = dom.cartEmptyError;
    } else {
      dom.cartEmptyError.hidden = true;
    }

    const nameVal = dom.customerName.value.trim();

    if (!nameVal) {
      showFieldError(dom.customerName, dom.errorCustomerName, "Ingresa tu nombre completo.");
      if (!firstInvalidEl) firstInvalidEl = dom.customerName;
    } else {
      clearFieldError(dom.customerName, dom.errorCustomerName);
    }

    const phoneVal = dom.customerPhone.value.trim();
    const digitsOnly = phoneVal.replace(/\D/g, "");

    if (digitsOnly.length !== 9) {
      showFieldError(
        dom.customerPhone,
        dom.errorCustomerPhone,
        "Ingresa un número de celular de exactamente 9 dígitos."
      );

      if (!firstInvalidEl) firstInvalidEl = dom.customerPhone;
    } else {
      clearFieldError(dom.customerPhone, dom.errorCustomerPhone);
    }

    if (state.modality === "delivery") {
      const addressVal = dom.customerAddress.value.trim();

      if (!addressVal) {
        showFieldError(
          dom.customerAddress,
          dom.errorCustomerAddress,
          "Ingresa tu dirección exacta para el delivery."
        );

        if (!firstInvalidEl) firstInvalidEl = dom.customerAddress;
      } else {
        clearFieldError(dom.customerAddress, dom.errorCustomerAddress);
      }
    }

    if (firstInvalidEl) {
      firstInvalidEl.scrollIntoView({ behavior: "smooth", block: "center" });

      if (typeof firstInvalidEl.focus === "function") {
        firstInvalidEl.focus({ preventScroll: true });
      }

      return false;
    }

    return true;
  }

  function buildOrderMessage() {
    const isDelivery = state.modality === "delivery";
    const modalityLabel = isDelivery ? "Delivery a domicilio" : "Recojo en local";

    const nameVal = dom.customerName.value.trim();
    const phoneVal = dom.customerPhone.value.trim();
    const paymentVal = dom.paymentMethod.value;
    const addressVal = dom.customerAddress.value.trim();
    const referenceVal = dom.customerReference.value.trim();
    const notesVal = dom.orderNotes.value.trim();

    const subtotal = getSubtotal();
    const hasPending = hasPendingPriceItems();
    const totalLabel = formatCartTotalLabel(subtotal, hasPending);

    const lines = [
      "*NUEVO PEDIDO – ENTRE MARES*",
      "━━━━━━━━━━━━━━",
      `*Modalidad:* ${modalityLabel}`,
      `*Cliente:* ${nameVal}`,
      `*Celular:* ${phoneVal}`,
      "━━━━━━━━━━━━━━",
      "*PEDIDO*"
    ];

    state.cart.forEach(function (item) {
      if (hasValidPrice(item.precio)) {
        const unit = formatPrice(item.precio);
        const lineTotal = formatPrice(Number(item.precio) * item.cantidad);

        lines.push(`• ${item.cantidad} × ${item.nombre} – S/ ${unit} = S/ ${lineTotal}`);
      } else {
        lines.push(`• ${item.cantidad} × ${item.nombre} – Precio por confirmar`);
      }
    });

    lines.push("━━━━━━━━━━━━━━");
    lines.push(`*Subtotal de platillos:* ${totalLabel}`);
    lines.push(`*Total parcial:* ${totalLabel}`);
    lines.push("━━━━━━━━━━━━━━");
    lines.push(`*Método de pago preferido:* ${paymentVal}`);

    if (isDelivery) {
      lines.push(`*Dirección:* ${addressVal}`);

      if (referenceVal) {
        lines.push(`*Referencia:* ${referenceVal}`);
      }
    }

    if (notesVal) {
      lines.push(`*Observaciones:* ${notesVal}`);
    }

    lines.push("━━━━━━━━━━━━━━");

    if (isDelivery) {
      lines.push(
        "Pendiente de confirmar por WhatsApp: costo de táperes y costo de delivery según distancia. Quedo atento(a) para confirmar el total final y el pago."
      );
    } else {
      lines.push(
        "Pendiente de confirmar por WhatsApp: costo de táperes. Quedo atento(a) para confirmar el total final y el pago."
      );
    }

    return lines.join("\n");
  }

  /* ========================================================================
     CONFIGURACIÓN DE WHATSAPP FLOTANTE, PAGOS Y PIE DE PÁGINA
     ======================================================================== */

  function initConfigBindings() {
    dom.floatingWhatsapp.href = buildWhatsAppUrl(
      CONFIG.WHATSAPP_GREETING || "Hola Entre Mares, vengo de su carta digital."
    );

    const methods =
      Array.isArray(CONFIG.PAYMENT_METHODS) && CONFIG.PAYMENT_METHODS.length > 0
        ? CONFIG.PAYMENT_METHODS
        : ["Yape", "Plin", "Efectivo"];

    const paymentIcons = {
      Yape: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>',
      Plin: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/></svg>',
      Efectivo: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></svg>'
    };

    dom.paymentMethodsGrid.innerHTML = "";
    dom.paymentMethod.value = methods[0];

    methods.forEach(function (method, idx) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "payment-option-card" + (idx === 0 ? " is-active" : "");
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", idx === 0 ? "true" : "false");
      btn.dataset.payment = method;
      btn.innerHTML = (paymentIcons[method] || "") + `<span>${method}</span>`;

      btn.addEventListener("click", function () {
        dom.paymentMethod.value = method;

        dom.paymentMethodsGrid.querySelectorAll(".payment-option-card").forEach(function (card) {
          const active = card.dataset.payment === method;
          card.classList.toggle("is-active", active);
          card.setAttribute("aria-checked", active ? "true" : "false");
        });
      });

      dom.paymentMethodsGrid.appendChild(btn);
    });

    const socials = CONFIG.SOCIAL_LINKS || {};

    const socialDefs = [
      {
        key: "instagram",
        label: "Instagram de Entre Mares",
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>'
      },
      {
        key: "tiktok",
        label: "TikTok de Entre Mares",
        svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.6 5.82s.51.5 0 0A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6c0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64c0 3.33 2.76 5.7 5.69 5.7c3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z"/></svg>'
      },
      {
        key: "facebook",
        label: "Facebook de Entre Mares",
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>'
      }
    ];

    dom.socialLinks.innerHTML = "";

    socialDefs.forEach(function (item) {
      const url = socials[item.key];
      if (typeof url !== "string" || url.trim() === "") return;

      const link = document.createElement("a");
      link.className = "social-circle-link";
      link.href = url.trim();
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute("aria-label", item.label);
      link.innerHTML = item.svg;

      dom.socialLinks.appendChild(link);
    });

    const address = typeof CONFIG.ADDRESS === "string" ? CONFIG.ADDRESS.trim() : "";
    const schedule = typeof CONFIG.SCHEDULE === "string" ? CONFIG.SCHEDULE.trim() : "";

    if (address || schedule) {
      dom.footerInfo.innerHTML = "";

      if (address) {
        const pAddr = document.createElement("p");
        pAddr.textContent = address;
        dom.footerInfo.appendChild(pAddr);
      }

      if (schedule) {
        const pSched = document.createElement("p");
        pSched.textContent = schedule;
        dom.footerInfo.appendChild(pSched);
      }

      dom.footerInfo.hidden = false;
    } else {
      dom.footerInfo.hidden = true;
    }
  }

  /* ========================================================================
     EVENTOS
     ======================================================================== */

  function bindEvents() {
    if (dom.floatingLogo) {
      dom.floatingLogo.addEventListener("click", function (event) {
        event.preventDefault();
        scrollWindowTo(0);
      });
    }

    dom.floatingCartBtn.addEventListener("click", openCart);
    dom.cartCloseBtn.addEventListener("click", closeCart);
    dom.cartBackdrop.addEventListener("click", closeCart);
    dom.cartClearBtn.addEventListener("click", clearCart);

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !dom.cartDrawer.hidden) {
        closeCart();
      }
    });

    dom.modalityButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        setModality(btn.dataset.modality);
      });
    });

    dom.customerName.addEventListener("input", function () {
      if (dom.customerName.value.trim()) {
        clearFieldError(dom.customerName, dom.errorCustomerName);
      }
    });

    dom.customerPhone.addEventListener("input", function () {
      const cleaned = dom.customerPhone.value.replace(/\D/g, "").slice(0, 9);

      if (dom.customerPhone.value !== cleaned) {
        dom.customerPhone.value = cleaned;
      }

      if (cleaned.length === 9) {
        clearFieldError(dom.customerPhone, dom.errorCustomerPhone);
      }
    });

    dom.customerAddress.addEventListener("input", function () {
      if (dom.customerAddress.value.trim()) {
        clearFieldError(dom.customerAddress, dom.errorCustomerAddress);
      }
    });

    dom.orderForm.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!validateOrder()) return;

      const message = buildOrderMessage();
      const url = buildWhatsAppUrl(message);

      window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  /* ========================================================================
     INICIALIZACIÓN
     ======================================================================== */

  function init() {
    state.cart = loadCart();

    initConfigBindings();
    renderCategoriesBar();
    renderCatalog();
    preloadAllMenuImages();
    setModality("delivery");
    renderCart();
    bindEvents();

    dom.body.classList.add("is-ready");

    if (dom.appShell) dom.appShell.setAttribute("aria-hidden", "false");
    if (dom.floatingControls) dom.floatingControls.setAttribute("aria-hidden", "false");

    if (dom.pageLoader) {
      requestAnimationFrame(function () {
        window.setTimeout(function () {
          dom.pageLoader.classList.add("is-loaded");
          window.setTimeout(function () {
            dom.pageLoader.hidden = true;
          }, 360);
        }, 120);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();