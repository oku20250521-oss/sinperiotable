document.addEventListener("DOMContentLoaded", () => {

  // ============================
  // DOM references
  // ============================

  
  const table = document.getElementById("periodic-table");
  const legend = document.getElementById("legend");
  const filters = document.getElementById("filter-buttons");
  const hoverPanel = document.getElementById("hover-panel");
  const hoverName = document.getElementById("hover-name");
  const hoverDetails = document.getElementById("hover-details");
  const panelLangToggle = document.getElementById("panel-lang-toggle");
  const headerLang = document.getElementById("language-toggle");
  const darkToggleBtn = document.getElementById("dark-mode-toggle");
  const tempSlider = document.getElementById("temp-slider");
  const tempOutput = document.getElementById("temp-output");
  const roomTempBtn = document.getElementById("room-temp-btn");

  let currentLang = "en";
  let currentFilter = "all";
  let currentTempC = 25; // Celsius

  // ============================
  // Translation helper
  // ============================
  function t(text) {
    if (currentLang === "si" && window.uiTextSI) {
      return uiTextSI[text] || text;
    }
    return text;
  }

function updatePageText() {
  const titleEl = document.getElementById("page-title");
  const h1El = document.getElementById("main-heading");

  if (titleEl) {
    document.title = pageText[currentLang].title;
  }

  if (h1El) {
    h1El.classList.add("fade-out");

    setTimeout(() => {
      h1El.textContent = pageText[currentLang].h1;
      h1El.classList.remove("fade-out");
      h1El.classList.add("fade-in");

      setTimeout(() => h1El.classList.remove("fade-in"), 300);
    }, 150);
  }
}
    

  // ============================
  // Hover panel dynamic positioning
  // ============================
  function positionHoverPanelForElement(element) {
    const box = document.querySelector(`.element-box[data-atomic-number="${element.atomicNumber}"]`);
    if (!box) return;

    const boxRect = box.getBoundingClientRect();
    const panelRect = hoverPanel.getBoundingClientRect();
    const gap = 14;

    // Mobile: bottom center
    if (window.innerWidth <= 640) {
      hoverPanel.style.position = "fixed";
      hoverPanel.style.left = "50%";
      hoverPanel.style.bottom = "12px";
      hoverPanel.style.top = "auto";
      hoverPanel.style.right = "auto";
      hoverPanel.style.transform = "translateX(-50%)";
      return;
    }

    hoverPanel.style.position = "fixed";
    hoverPanel.style.transform = "none";

    const spaceRight = window.innerWidth - boxRect.right;
    const spaceLeft = boxRect.left;

    if (spaceRight >= panelRect.width + gap) {
      hoverPanel.style.left = `${boxRect.right + gap}px`;
      hoverPanel.style.right = "auto";
    } else if (spaceLeft >= panelRect.width + gap) {
      hoverPanel.style.left = `${boxRect.left - panelRect.width - gap}px`;
      hoverPanel.style.right = "auto";
    } else {
      hoverPanel.style.left = `${Math.max(gap, window.innerWidth - panelRect.width - gap)}px`;
      hoverPanel.style.right = "auto";
    }

    let top = boxRect.top + boxRect.height / 2 - panelRect.height / 2;
    top = Math.max(12, Math.min(top, window.innerHeight - panelRect.height - 12));
    hoverPanel.style.top = `${top}px`;
  }

  // ============================
  // State & Temperature Logic
  // ============================
  function getStateAtTemp(element, tempC) {
    if (element.meltingPoint == null || element.boilingPoint == null) return "unknown";
    if (tempC < element.meltingPoint) return "solid";
    if (tempC >= element.meltingPoint && tempC < element.boilingPoint) return "liquid";
    if (tempC >= element.boilingPoint) return "gas";
    return "unknown";
  }

  function updateStatesFromTemp() {
    document.querySelectorAll(".element-box").forEach(box => {
      const el = elements.find(e => String(e.atomicNumber) === box.dataset.atomicNumber);
      if (!el) return;
      const st = getStateAtTemp(el, currentTempC);
      box.dataset.state = st;
      box.classList.remove("state-solid","state-liquid","state-gas","state-unknown");
      box.classList.add(`state-${st}`);
      const label = box.querySelector("div:last-child");
      if (label) label.textContent = st;
    });
  }

  function enableStateView() { document.body.classList.add("state-active"); }
  function disableStateView() { document.body.classList.remove("state-active"); }

  function updateTemperatureDisplay(kelvin) {
    const c = kelvin - 273.15;
    const f = (c * 9) / 5 + 32;
    tempOutput.textContent = `${Math.round(kelvin)}\u202FK | ${Math.round(c)}\u202F°C | ${Math.round(f)}\u202F°F`;
  }

  function showStatesAtKelvin(kelvin) {
    currentTempC = kelvin - 273.15;
    updateStatesFromTemp();
  } 

  // ============================
  // Legend & Filters
  // ============================
  function buildLegend() {
    legend.innerHTML = "";
    mainCategories.forEach(cat => {
      if (cat.id === "all") return;
      const item = document.createElement("div");
      item.className = 'legend-item';
      item.dataset.category = cat.id;
      const color = document.createElement("span");
      color.className = 'legend-color ' + cat.id;
      const label = document.createElement("span");
      label.textContent = currentLang === "en" ? cat.en : (cat.si || cat.en);
      item.appendChild(color);
      item.appendChild(label);
      item.addEventListener("mouseenter", () => {
        document.querySelectorAll(".element-box").forEach(box => {
          if (box.dataset.category !== cat.id) box.classList.add("dimmed");
        });
      });
      item.addEventListener("mouseleave", () => {
        document.querySelectorAll(".element-box").forEach(box => box.classList.remove("dimmed"));
      });
      legend.appendChild(item);
    });
  }

  function buildFilters() {
    filters.innerHTML = "";
    mainCategories.forEach(cat => {
      const btn = document.createElement("button");
      btn.textContent = currentLang === "en" ? cat.en : (cat.si || cat.en);
      btn.dataset.filter = cat.id;
      btn.classList.toggle("active", cat.id === currentFilter);
      btn.setAttribute("aria-pressed", String(cat.id === currentFilter));
      btn.addEventListener("click", () => {
        currentFilter = cat.id;
        updateFilterButtons();
        renderTable();
      });
      filters.appendChild(btn);
    });
  }

  function updateFilterButtons() {
    [...filters.children].forEach(btn => {
      const active = btn.dataset.filter === currentFilter;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function getMainCategory(el) {
    const metals = ["alkali","alkaline-earth","transition","post-transition","lanthanide","actinide"];
    const nonMetals = ["nonmetal","halogen","noble-gas"];
    if (metals.includes(el.category)) return "metal";
    if (el.category === "metalloid") return "metalloid";
    if (nonMetals.includes(el.category)) return "nonmetal";
    return "unknown";
  }

  // ============================
  // Render Periodic Table
  // ============================
  function renderTable() {
    table.innerHTML = "";
    elements.forEach(el => {
      if (currentFilter !== "all" && el.category !== currentFilter) return;
      const box = document.createElement("div");
box.classList.add(
  "element-box",
  el.category,
  "text-gray-900",     // default text color for light mode
  "dark:text-white"    // white text in dark mode
);

      box.setAttribute("role", "gridcell");
      box.setAttribute("tabindex", 0);
      box.dataset.atomicNumber = el.atomicNumber;
      box.dataset.symbol = el.symbol;
      box.dataset.category = el.category;
      box.dataset.name = el.name.en;

      const state = getStateAtTemp(el, currentTempC);
      box.dataset.state = state;
      box.classList.add(`state-${state}`);
      box.innerHTML = `
        <div class="atomic-number">${el.atomicNumber}</div>
        <div class="symbol">${el.symbol}</div>
        <div class="name">${currentLang === "en" ? el.name.en : (el.name.si || el.name.en)}</div>
        <div class="weight">${el.weight}</div>
        <div style="font-size:11px;margin-top:4px;text-transform:capitalize;">${state}</div>`;

      if (el.period && el.group) {
        box.style.gridColumn = el.group;
        box.style.gridRow = el.period;
      } else if (el.category === 'lanthanide') {
        const idx = elements.filter(e => e.category==='lanthanide').findIndex(e => e.atomicNumber === el.atomicNumber);
        box.style.gridRow = 8;
        box.style.gridColumn = 4 + idx;
      } else if (el.category === 'actinide') {
        const idx = elements.filter(e => e.category==='actinide').findIndex(e => e.atomicNumber === el.atomicNumber);
        box.style.gridRow = 9;
        box.style.gridColumn = 4 + idx;
      }

      box.addEventListener("mouseenter", () => showHover(el));
      box.addEventListener("mouseleave", hideHover);
      box.addEventListener("focus", () => showHover(el));
      box.addEventListener("blur", hideHover);
      box.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); showHover(el); }
        if (e.key === "Escape") hideHover();
      });
      table.appendChild(box);
    });
  }

  // ============================
  // Hover panel content
  // ============================
  function addDetailRow(labelEn, labelSi, value) {
    const tr = document.createElement('tr');
    const left = document.createElement('td');
    const right = document.createElement('td');
    left.innerHTML = currentLang === 'en' ? labelEn : (labelSi || labelEn);
    right.innerHTML = value ?? '-';
    tr.appendChild(left);
    tr.appendChild(right);
    hoverDetails.appendChild(tr);
  }

  function showHover(el) {
    const state = getStateAtTemp(el, currentTempC);
    const categoryObj = mainCategories.find(c => c.id === el.category);

    hoverName.textContent = currentLang === "en"
      ? `${el.name.en} (${el.symbol})`
      : `${el.name.si || el.name.en} (${el.symbol})`;

    hoverDetails.innerHTML = "";
    addDetailRow("Atomic Number", "පරමාණු අංකය", el.atomicNumber);
    addDetailRow("Symbol", "සංකේතය", el.symbol);
    addDetailRow("Atomic Mass", "පරමාණුක ස්කන්ධය", el.weight);
    addDetailRow("Category", "ප්‍රවර්ගය", currentLang === "en" ? categoryObj?.en : (categoryObj?.si || categoryObj?.en));
    addDetailRow("Melting Point (°C)", "ද්‍රවාංකය (°C)", el.meltingPoint ?? '-');
    addDetailRow("Boiling Point (°C)", "තාපාංකය (°C)", el.boilingPoint ?? '-');
    addDetailRow("Electron configuration", "ඉලෙක්ට්‍රොන වින්‍යාසය", el.electronConfig ?? '-');
    const shells = el.shells ? el.shells.join(' · ') : '-';
    addDetailRow("Energy levels (shells)", "ශක්ති මට්ටම් (ශෙල්)", shells);
    addDetailRow("Discovery", "හඳුනාගත් වර්ෂය", el.discovery ?? '-');
    addDetailRow("1st ionization (eV)", "පළමු අයනීකරණය (eV)", el.ionization ?? '-');
    const usesVal = el.uses ?
      (currentLang === 'en' ? el.uses.en.join(', ') : (el.uses.si?.join(', ') || el.uses.en.join(', '))) : '-';
    addDetailRow("Uses (short)", "භාවිතයන්", usesVal);
    addDetailRow("State at current temperature", "උෂ්ණත්වය තුල තත්ත්වය", `${currentTempC}°C — ${state}`);

    hoverPanel.style.display = "block";
    positionHoverPanelForElement(el);
  }

  function hideHover() {
    hoverName.textContent = currentLang === "en"
      ? "Hover an element"
      : "මූලද්‍රව්‍යයක් මත මූසික ඊතලය තබන්න";
    hoverDetails.innerHTML = "";
  }

  // ============================
  // Language & Dark Mode
  // ============================
  function setLanguage(lang) {
    currentLang = lang;
    document.querySelectorAll('#panel-lang-toggle, #language-toggle').forEach(btn => {
      btn.textContent = lang === 'en' ? 'EN' : 'සි';
    });
  //  document.querySelector("h1").textContent = t("Interactive Periodic Table");
    updatePageText();

    buildLegend();
    buildFilters();
    renderTable();
    hideHover();
  }

  panelLangToggle.addEventListener('click', ()=> setLanguage(currentLang==='en'?'si':'en'));
  headerLang.addEventListener('click', ()=> setLanguage(currentLang==='en'?'si':'en'));

  darkToggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    darkToggleBtn.textContent = document.body.classList.contains("dark") ? "🌙" : "🌞";
  });

  // ============================
  // Temperature interactivity
  // ============================
  roomTempBtn.addEventListener("mouseenter", () => {
    showStatesAtKelvin(298);
    enableStateView();
  });
  roomTempBtn.addEventListener("mouseleave", () => disableStateView());

  tempSlider.addEventListener("mouseenter", () => {
    enableStateView();
    showStatesAtKelvin(parseFloat(tempSlider.value));
  });

  tempSlider.addEventListener("input", () => {
    const kelvin = parseFloat(tempSlider.value);
    updateTemperatureDisplay(kelvin);
    if (tempSlider.matches(":hover")) showStatesAtKelvin(kelvin);
  });

  tempSlider.addEventListener("mouseleave", () => disableStateView());

  roomTempBtn.addEventListener("click", () => {
    const roomKelvin = 298;
    tempSlider.value = roomKelvin;
    updateTemperatureDisplay(roomKelvin);
    currentTempC = roomKelvin - 273.15;
    enableStateView();
    updateStatesFromTemp();
  });

  // ============================
  // Initialization
  // ============================
  setLanguage('en');
  renderTable();
  updateTemperatureDisplay(298);
  hideHover();

  // ============================
  // Element Search
  // ============================
  document.querySelectorAll(".element-search").forEach(input => {
    input.addEventListener("input", e => {
      const query = e.target.value.toLowerCase().trim();
      document.querySelectorAll(".element-box").forEach(box => {
        const searchable = `${box.dataset.atomicNumber} ${box.dataset.symbol} ${box.dataset.name}`.toLowerCase();
        const match = query === "" || searchable.includes(query);
        box.style.opacity = match ? "1" : "0.15";
        box.style.pointerEvents = match ? "auto" : "none";
      });
    });
  });

});


