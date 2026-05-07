const competitors = [
  ["Deluxe Room - RETAIL", true, "Форма бронирования, Яндекс Путешествия, Agoda", true, "Яндекс Путешествия, Agoda, 2Gis"],
  ["Patong Beach Resort", true, "Форма бронирования, Яндекс Путешествия, Agoda", true, "Яндекс Путешествия, Agoda"],
  ["Ocean View Suite - PROMO", true, "Форма бронирования, Яндекс Путешествия, Agoda", true, "Яндекс Путешествия, Agoda"],
  ["Mountain Escape Lodge", true, "Форма бронирования, Яндекс Путешествия, Agoda", true, "Яндекс Путешествия, Agoda, 2Gis"],
  ["Garden Villa - EARLY BIRD", true, "Форма бронирования, Яндекс Путешествия, Agoda", true, "Яндекс Путешествия, Agoda"],
  ["City Center Apartment", false, "Форма бронирования, Яндекс Путешествия, Agoda, Островок", true, "Яндекс Путешествия, Agoda, 2Gis", true],
  ["Penthouse Suite - WEEKEND", false, "Форма бронирования, Яндекс Путешествия, Agoda", false, "Яндекс Путешествия, Agoda"],
  ["Lakeside Cabin", false, "Форма бронирования, Яндекс Путешествия, Agoda", true, "Яндекс Путешествия, Agoda"],
  ["Family Room - SUMMER DEAL", false, "Форма бронирования, Яндекс Путешествия, Agoda", true, "Яндекс Путешествия, Agoda"],
  ["Historic Downtown Inn", false, "Форма бронирования, Яндекс Путешествия, Agoda", false, "Яндекс Путешествия, Agoda, 2Gis"],
];

const hotelBaseHotels = [
  {
    id: "2008",
    name: "Deluxe Room - RETAIL",
    sources: [
      ["BOOKING", "success"],
      ["BOOKING ENGINE", "success"],
      ["AGODA", "success"],
      ["ОСТРОВОК", "danger"],
    ],
    country: "Таиланд",
    region: "Пхукет",
    city: "Патонг",
    address: "Сои Хемингвэйс Силк, Патонг, Пхукет",
    priceSources: "BOOKING, BOOKING ENGINE, AGODA, ОСТРОВОК",
    reviewSources: "BOOKING, AGODA",
  },
  {
    id: "20567",
    name: "Patong Beach Resort",
    sources: [
      ["BOOKING", "success"],
      ["BOOKING ENGINE", "success"],
      ["AGODA", "success"],
      ["ЯНДЕКС ПУТЕШЕСТВИЯ", "muted"],
    ],
    country: "Таиланд",
    region: "Пхукет",
    city: "Патонг",
    address: "Бангла-роуд, Патонг, Пхукет, Таиланд",
    priceSources: "BOOKING, BOOKING ENGINE, AGODA",
    reviewSources: "BOOKING, AGODA, ЯНДЕКС ПУТЕШЕСТВИЯ",
  },
  {
    id: "2012",
    name: "Ocean View Suite - PROMO",
    sources: [
      ["BOOKING", "success"],
      ["BOOKING ENGINE", "success"],
      ["AGODA", "danger"],
    ],
    country: "Таиланд",
    region: "Пхукет",
    city: "Ката",
    address: "Пляж Ката, Ката, Пхукет, Таиланд",
    priceSources: "BOOKING, BOOKING ENGINE, AGODA",
    reviewSources: "BOOKING, AGODA",
  },
  {
    id: "45210",
    name: "Mountain Escape Lodge",
    sources: [
      ["BOOKING", "success"],
      ["BOOKING ENGINE", "success"],
      ["AGODA", "success"],
      ["ЯНДЕКС ПУТЕШЕСТВИЯ", "success"],
    ],
    country: "Таиланд",
    region: "Бангкок",
    city: "Бангкок",
    address: "Рынок Чатучак, Бангкок, Таиланд",
    priceSources: "BOOKING, BOOKING ENGINE, AGODA, ЯНДЕКС ПУТЕШЕСТВИЯ",
    reviewSources: "BOOKING, AGODA, ЯНДЕКС ПУТЕШЕСТВИЯ",
  },
  {
    id: "1999",
    name: "Garden Villa - EARLY BIRD",
    sources: [
      ["BOOKING", "success"],
      ["BOOKING ENGINE", "success"],
      ["AGODA", "muted"],
    ],
    country: "Таиланд",
    region: "Бангкок",
    city: "Бангкок",
    address: "Улица Каосан, Бангкок, Таиланд",
    priceSources: "BOOKING, BOOKING ENGINE",
    reviewSources: "BOOKING, AGODA",
  },
  {
    id: "32489",
    name: "City Center Apartment",
    sources: [
      ["BOOKING", "success"],
      ["BOOKING ENGINE", "success"],
      ["ОСТРОВОК", "danger"],
      ["ЯНДЕКС ПУТЕШЕСТВИЯ", "success"],
    ],
    country: "Таиланд",
    region: "Сураттхани",
    city: "Кхао Сок",
    address: "Национальный парк Кхао Сок, Сураттхани, Таиланд",
    priceSources: "BOOKING, BOOKING ENGINE, ОСТРОВОК, ЯНДЕКС ПУТЕШЕСТВИЯ",
    reviewSources: "BOOKING, ЯНДЕКС ПУТЕШЕСТВИЯ",
  },
  {
    id: "2025",
    name: "Penthouse Suite - WEEKEND",
    sources: [
      ["BOOKING", "success"],
      ["BOOKING ENGINE", "success"],
      ["AGODA", "success"],
    ],
    country: "Таиланд",
    region: "Бангкок",
    city: "Бангкок",
    address: "Храм Ват Арун, Бангкок, Таиланд",
    priceSources: "BOOKING, BOOKING ENGINE, AGODA",
    reviewSources: "BOOKING, AGODA",
  },
  {
    id: "17834",
    name: "Lakeside Cabin",
    sources: [
      ["BOOKING", "success"],
      ["BOOKING ENGINE", "muted"],
      ["AGODA", "success"],
    ],
    country: "Таиланд",
    region: "Пхукет",
    city: "Патонг",
    address: "Пляж Патонг, Патонг, Пхукет, Таиланд",
    priceSources: "BOOKING, BOOKING ENGINE, AGODA",
    reviewSources: "BOOKING, AGODA",
  },
  {
    id: "2015",
    name: "Family Room - SUMMER DEAL",
    sources: [
      ["BOOKING", "success"],
      ["BOOKING ENGINE", "success"],
      ["AGODA", "danger"],
    ],
    country: "Таиланд",
    region: "Сураттхани",
    city: "Кхао Сок",
    address: "Национальный парк Кхао Сок, Сураттхани, Таиланд",
    priceSources: "BOOKING, BOOKING ENGINE, AGODA",
    reviewSources: "BOOKING, AGODA",
  },
  {
    id: "38976",
    name: "Historic Downtown Inn",
    sources: [
      ["BOOKING", "success"],
      ["BOOKING ENGINE", "success"],
      ["AGODA", "success"],
      ["ОСТРОВОК", "muted"],
    ],
    country: "Таиланд",
    region: "Канчанабури",
    city: "Канчанабури",
    address: "Мост на реке Квай, Канчанабури, Таиланд",
    priceSources: "BOOKING, BOOKING ENGINE, AGODA, ОСТРОВОК",
    reviewSources: "BOOKING, AGODA",
  },
];

const competitorHotelCandidates = [
  ["HB-001", "Deluxe Room - RETAIL", "Сои Хемингвэйс Силк, Патонг, Пхукет,", "Форма бронирования, Яндекс Путешествия, Agoda", "Яндекс Путешествия, Agoda, 2Gis"],
  ["HB-002", "Patong Beach Resort", "Бангла-роуд, Патонг, Пхукет, Таиланд", "Форма бронирования, Яндекс Путешествия, Agoda", "Яндекс Путешествия, Agoda"],
  ["HB-003", "Ocean View Suite - PROMO", "Пляж Ката, Ката, Пхукет, Таиланд", "Форма бронирования, Яндекс Путешествия, Agoda", "Яндекс Путешествия, Agoda"],
  ["HB-004", "Mountain Escape Lodge", "Рынок Чатучак, Бангкок, Таиланд", "Форма бронирования, Яндекс Путешествия, Agoda", "Яндекс Путешествия, Agoda, 2Gis"],
  ["HB-005", "Mountain Escape Lodge", "Улица Каосан, Бангкок, Таиланд", "Форма бронирования, Яндекс Путешествия, Agoda", "Яндекс Путешествия, Agoda", true, true],
  ["HB-006", "City Center Apartment", "Национальный парк Кхао Сок, Сураттхани, Таиланд", "Форма бронирования, Яндекс Путешествия, Agoda, Островок", "Яндекс Путешествия, Agoda, 2Gis", true],
  ["HB-007", "Penthouse Suite - WEEKEND", "Храм Ват Арун, Бангкок, Таиланд", "Форма бронирования, Яндекс Путешествия, Agoda", "Яндекс Путешествия, Agoda"],
  ["HB-008", "Lakeside Cabin", "Пляж Патонг, Патонг, Пхукет, Таиланд", "Форма бронирования, Яндекс Путешествия, Agoda", "Яндекс Путешествия, Agoda"],
  ["HB-009", "Family Room - SUMMER DEAL", "Национальный парк Кхао Сок, Сураттхани, Таиланд", "Форма бронирования, Яндекс Путешествия, Agoda", "Яндекс Путешествия, Agoda"],
  ["HB-010", "Historic Downtown Inn", "Мост на реке Квай, Канчанабури, Таиланд", "Форма бронирования, Яндекс Путешествия, Agoda", "Яндекс Путешествия, Agoda, 2Gis"],
];

let activeTab = "competitors";
let dirty = false;
let modalMode = null;
let toastTimer = null;
let pendingDeleteIndex = null;
let hotelDetailReturnRoute = "competitors";
const selectedCandidateIds = new Set();

const rows = document.querySelector("#competitorsRows");
const modal = document.querySelector("#modalBackdrop");
const dialogTitle = document.querySelector("#dialogTitle");
const dialogText = document.querySelector("#dialogText");
const dialogActions = document.querySelector("#dialogActions");
const toast = document.querySelector("#toast");
const toastMessage = document.querySelector("#toastMessage");
const toastClose = document.querySelector("#toastClose");
const currencySelect = document.querySelector("#currencySelect");
const currencyWarning = document.querySelector("#currencyWarning");
const hotelFilled = document.querySelector("#hotelFilled");
const hotelEmpty = document.querySelector("#hotelEmpty");
const replaceHotelButton = document.querySelector("#replaceHotelButton");
const collectionStatus = document.querySelector("#collectionStatus");
const hotelCollectionBadge = document.querySelector("#hotelCollectionBadge");
const competitorsRoute = document.querySelector("#competitorsRoute");
const addCompetitorRoute = document.querySelector("#addCompetitorRoute");
const addHotelsRows = document.querySelector("#addHotelsRows");
const addHotelsSearch = document.querySelector("#addHotelsSearch");
const addSelectedCompetitorsButton = document.querySelector("#addSelectedCompetitors");
const replaceHotelRoute = document.querySelector("#replaceHotelRoute");
const replaceHotelsRows = document.querySelector("#replaceHotelsRows");
const replaceHotelsSearch = document.querySelector("#replaceHotelsSearch");
const hotelbaseRoute = document.querySelector("#hotelbaseRoute");
const hotelbaseList = document.querySelector("#hotelbaseList");
const hotelbaseSearch = document.querySelector("#hotelbaseSearch");
const hotelbaseCount = document.querySelector("#hotelbaseCount");
const hotelDetailRoute = document.querySelector("#hotelDetailRoute");
const hotelDetailTitle = document.querySelector("#hotelDetailTitle");
const hotelDetailCountry = document.querySelector("#hotelDetailCountry");
const hotelDetailRegion = document.querySelector("#hotelDetailRegion");
const hotelDetailCity = document.querySelector("#hotelDetailCity");
const hotelDetailAddress = document.querySelector("#hotelDetailAddress");
const hotelDetailSources = document.querySelector("#hotelDetailSources");

// Static prototype adapter: mirrors Reactor component roles without adding a React build step.
function applyReactorComponents(root = document) {
  const mark = (selector, component, variant) => {
    root.querySelectorAll(selector).forEach((element) => {
      element.dataset.reactorComponent = component;
      if (variant) element.dataset.reactorVariant = variant;
    });
  };

  mark(".app-shell", "Scaffold");
  mark(".sidebar", "MainMenu");
  mark(".topbar", "Ribbon");
  mark(".content", "Page");
  mark("h1", "PageTitle");
  mark(".menu-item", "MenuItem");
  mark(".support", "SupportCard");
  mark(".tile", "Tile");
  mark(".tile-header, .hotelbase-panel-header", "TileHeader");
  mark(".btn", "Button");
  mark(".btn.primary", "PrimaryButton", "primary");
  mark(".btn.secondary", "Button", "default");
  mark(".icon-button, .delete-btn, .hotelbase-action-button", "IconButton");
  mark(".dash-button", "DashedButton");
  mark(".tabs", "ContentSwitcher");
  mark(".switch", "Switch");
  mark("table", "Table");
  mark(".pagination", "Pagination");
  mark(".filter-chip, .detail-field.select-like", "SelectButton");
  mark(".filter-menu", "SelectPopup");
  mark(".reactor-select", "Select");
  mark("select", "SelectField");
  mark("input[type='search']", "SearchField");
  mark("input:not([type]), input[type='text']", "Field");
  mark(".modal-backdrop", "DialogWindow");
  mark(".toast", "SnackbarWindow");
  mark(".toggle-tooltip", "HintWindow");
  mark(".badge, .status-badge, .source-badge", "Badge");

  root.querySelectorAll(".source-badge").forEach((element) => {
    element.dataset.reactorVariant = "outlined";
    element.dataset.reactorStatus = element.classList.contains("success")
      ? "success"
      : element.classList.contains("danger")
        ? "danger"
        : "neutral";
  });

  root.querySelectorAll(".reactor-select").forEach((element) => {
    element.dataset.reactorMultiple = "true";
  });

  root.querySelectorAll(".tab").forEach((element) => {
    element.dataset.reactorComponent = "Button";
    element.dataset.reactorVariant = element.classList.contains("active") ? "selected" : "default";
  });
}

function updateReactorSelectSummary(selectRoot) {
  const checkboxes = Array.from(selectRoot.querySelectorAll(".filter-menu input[type='checkbox']"));
  const button = selectRoot.querySelector(".filter-chip");
  if (!button || checkboxes.length === 0) return;

  const selectedCount = checkboxes.filter((checkbox) => checkbox.checked).length;
  const label = selectRoot.dataset.selectLabel || button.textContent.split(":")[0].trim();
  const value = selectedCount === checkboxes.length ? "Все" : `${selectedCount} из ${checkboxes.length}`;
  let valueElement = button.querySelector("span");

  if (!valueElement) {
    valueElement = document.createElement("span");
    button.append(valueElement);
  }

  button.dataset.selectLabel = label;
  button.setAttribute("aria-haspopup", "listbox");
  button.setAttribute("aria-expanded", String(selectRoot.classList.contains("open")));
  button.innerHTML = `${label}: <span>${value}</span>`;
  button.classList.toggle("has-selection", selectedCount > 0 && selectedCount < checkboxes.length);
  selectRoot.dataset.reactorValue = value;
}

function updateAllReactorSelectSummaries(root = document) {
  root.querySelectorAll(".reactor-select").forEach(updateReactorSelectSummary);
}

function renderRows() {
  rows.innerHTML = competitors
    .map((item, index) => {
      const [name, priceOn, priceSources, reviewOn, reviewSources, disabledPrice] = item;
      return `
        <tr>
          <td><a href="#" data-action="open-competitor" data-index="${index}">${name}</a></td>
          <td class="switch-col">
            ${
              disabledPrice
                ? `<span class="toggle-tooltip-wrap">
                    <button class="switch ${priceOn ? "on" : ""} disabled" data-kind="price" data-index="${index}" aria-label="Сбор цен ${name}"></button>
                    <span class="toggle-tooltip" role="tooltip">Подписка RateShopper позволяет только 5 активных конкурентов. Обратитесь к вашему менеджеру, чтобы увеличить количество</span>
                  </span>`
                : `<button class="switch ${priceOn ? "on" : ""}" data-kind="price" data-index="${index}" aria-label="Сбор цен ${name}"></button>`
            }
          </td>
          <td>${priceSources}</td>
          <td class="switch-col">
            <button class="switch ${reviewOn ? "on" : ""}" data-kind="review" data-index="${index}" aria-label="Сбор отзывов ${name}"></button>
          </td>
          <td>${reviewSources}</td>
          <td class="action-col"><button class="delete-btn" data-action="delete" data-index="${index}" aria-label="Удалить ${name}"><span class="svg-icon icon-delete" aria-hidden="true"></span></button></td>
        </tr>
      `;
    })
    .join("");
  applyReactorComponents(rows);
}

function renderSourceBadges(sources) {
  return sources.map(([label, tone]) => `<span class="source-badge ${tone}">${label}</span>`).join("");
}

function getDefaultHotelDetail(name = "Ocean View Suite - PROMO") {
  const cleanName = (name || "").trim();
  const knownHotel = hotelBaseHotels.find((hotel) => hotel.name === cleanName) || hotelBaseHotels[2];
  return {
    ...knownHotel,
    name: cleanName || knownHotel.name,
    sourcesList: [
      {
        name: "Форма бронирования",
        id: "3242342",
        url: "https://www.booking.com/hotel/th/hemingways-silk.html",
        enabled: true,
      },
      {
        name: "Островок",
        id: "hemingwayssilkhotel",
        url: "https://www.booking.com/hotel/th/hemingways-silk.html",
        enabled: true,
      },
      {
        name: "Agoda",
        id: "hemingwayssilkhotel",
        url: "https://www.booking.com/hotel/th/hemingways-silk.html",
        enabled: false,
        error: "Не удалось загрузить данные. Отредактируйте источник",
      },
    ],
  };
}

function getHotelDetailByName(name) {
  const cleanName = (name || "").trim();
  const baseHotel = hotelBaseHotels.find((hotel) => hotel.name === cleanName);
  if (baseHotel) return getDefaultHotelDetail(baseHotel.name);

  const candidate = competitorHotelCandidates.find((hotel) => hotel[1] === cleanName);
  if (candidate) {
    return {
      ...getDefaultHotelDetail(candidate[1]),
      id: candidate[0],
      name: candidate[1],
      address: candidate[2],
    };
  }

  return getDefaultHotelDetail(cleanName);
}

function renderHotelDetailSources(sources) {
  hotelDetailSources.innerHTML = sources
    .map(
      (source) => `
        <div class="hotel-source-row">
          <div class="hotel-source-main">
            <div class="hotel-source-top">
              <button class="switch ${source.enabled ? "on" : ""}" type="button" aria-label="${source.name}"></button>
              <div class="hotel-source-copy">
                <div class="hotel-source-name">
                  <span>${source.name}</span>
                  ${source.error ? `<b>ОШИБКА</b>` : ""}
                </div>
                ${
                  source.error
                    ? `<p class="hotel-source-error">${source.error}</p>`
                    : `<p class="hotel-source-helper">ID: ${source.id}</p>`
                }
              </div>
            </div>
            <div class="source-url-field">
              <span>URL:</span>
              <p>${source.url}</p>
            </div>
          </div>
          <button class="btn secondary source-delete-button" type="button"><span class="btn-icon svg-icon icon-delete" aria-hidden="true"></span>Удалить</button>
        </div>
      `
    )
    .join("");
  applyReactorComponents(hotelDetailSources);
}

function renderHotelBaseList(filter = "") {
  const normalizedFilter = filter.trim().toLowerCase();
  const filteredHotels = hotelBaseHotels.filter((hotel) => {
    const haystack = `${hotel.id} ${hotel.name} ${hotel.country} ${hotel.region} ${hotel.city} ${hotel.address} ${hotel.priceSources} ${hotel.reviewSources}`.toLowerCase();
    return haystack.includes(normalizedFilter);
  });

  hotelbaseCount.textContent = filter.trim() ? filteredHotels.length : "1 500";
  hotelbaseList.innerHTML = filteredHotels
    .map(
      (hotel) => `
        <tr>
          <td>${hotel.id}</td>
          <td><a href="#" data-action="open-hotel-detail" data-id="${hotel.id}">${hotel.name}</a></td>
          <td><div class="source-badges">${renderSourceBadges(hotel.sources)}</div></td>
          <td>${hotel.country}</td>
          <td>${hotel.region}</td>
          <td>${hotel.city}</td>
          <td>${hotel.address}</td>
          <td class="hotelbase-action-cell">
            <button class="hotelbase-action-button" data-action="select-hotel" data-id="${hotel.id}" aria-label="Действия для ${hotel.name}">
              <span class="svg-icon icon-more-horiz" aria-hidden="true"></span>
            </button>
          </td>
        </tr>
      `
    )
    .join("");
  applyReactorComponents(hotelbaseList);
}

function renderAddHotels(filter = "") {
  const normalizedFilter = filter.trim().toLowerCase();
  const filteredHotels = competitorHotelCandidates.filter((hotel) => {
    const [id, name, address, priceSources, reviewSources] = hotel;
    return `${id} ${name} ${address} ${priceSources} ${reviewSources}`.toLowerCase().includes(normalizedFilter);
  });

  addHotelsRows.innerHTML = filteredHotels
    .map((hotel) => {
      const [id, name, address, priceSources, reviewSources, selected, alreadyAdded] = hotel;
      const isChecked = selectedCandidateIds.has(id) || alreadyAdded;
      return `
        <tr class="${alreadyAdded ? "already-added" : ""}">
          <td class="check-cell">
            <label class="add-checkbox-wrap">
              <input type="checkbox" data-id="${id}" ${isChecked ? "checked" : ""} ${alreadyAdded ? "disabled" : ""} aria-label="Выбрать ${name}" />
              ${alreadyAdded ? `<span class="add-row-hint">Отель уже добавлен в список конкурентов</span>` : ""}
            </label>
          </td>
          <td>${name}</td>
          <td>${address}</td>
          <td>${priceSources}</td>
          <td>${reviewSources}</td>
        </tr>
      `;
    })
    .join("");
  updateAddSelectedButton();
  applyReactorComponents(addHotelsRows);
}

function renderReplaceHotels(filter = "") {
  const normalizedFilter = filter.trim().toLowerCase();
  const filteredHotels = competitorHotelCandidates.filter((hotel) => {
    const [id, name, address, priceSources, reviewSources] = hotel;
    return `${id} ${name} ${address} ${priceSources} ${reviewSources}`.toLowerCase().includes(normalizedFilter);
  });

  replaceHotelsRows.innerHTML = filteredHotels
    .map((hotel) => {
      const [id, name, address, priceSources, reviewSources] = hotel;
      return `
        <tr>
          <td>${name}</td>
          <td>${address}</td>
          <td>${priceSources}</td>
          <td>${reviewSources}</td>
          <td class="replace-action-cell"><button class="btn secondary row-add-button" data-action="replace-hotel" data-id="${id}">Добавить</button></td>
        </tr>
      `;
    })
    .join("");
  applyReactorComponents(replaceHotelsRows);
}

function updateAddSelectedButton() {
  addSelectedCompetitorsButton.disabled = selectedCandidateIds.size === 0;
}

function showCompetitorsRoute() {
  competitorsRoute.classList.add("active");
  addCompetitorRoute.classList.remove("active");
  replaceHotelRoute.classList.remove("active");
  hotelbaseRoute.classList.remove("active");
  hotelDetailRoute.classList.remove("active");
}

function showAddCompetitorRoute() {
  competitorsRoute.classList.remove("active");
  hotelbaseRoute.classList.remove("active");
  replaceHotelRoute.classList.remove("active");
  hotelDetailRoute.classList.remove("active");
  addCompetitorRoute.classList.add("active");
  renderAddHotels(addHotelsSearch.value);
  updateAddSelectedButton();
}

function showReplaceHotelRoute() {
  competitorsRoute.classList.remove("active");
  addCompetitorRoute.classList.remove("active");
  hotelbaseRoute.classList.remove("active");
  hotelDetailRoute.classList.remove("active");
  replaceHotelRoute.classList.add("active");
  renderReplaceHotels(replaceHotelsSearch.value);
}

function showHotelBaseRoute() {
  competitorsRoute.classList.remove("active");
  addCompetitorRoute.classList.remove("active");
  replaceHotelRoute.classList.remove("active");
  hotelDetailRoute.classList.remove("active");
  hotelbaseRoute.classList.add("active");
  renderHotelBaseList(hotelbaseSearch.value);
}

function showHotelDetailRoute(hotel, returnRoute = "competitors") {
  hotelDetailReturnRoute = returnRoute;
  hotelDetailTitle.textContent = hotel.name;
  hotelDetailCountry.textContent = hotel.country || "Таиланд";
  hotelDetailRegion.textContent = hotel.region || "Пхукет";
  hotelDetailCity.textContent = hotel.city || "Патонг";
  hotelDetailAddress.textContent = hotel.address || "Сои Хемингвэйс Силк, Патонг, Пхукет, Таиланд";
  renderHotelDetailSources(hotel.sourcesList || getDefaultHotelDetail(hotel.name).sourcesList);

  competitorsRoute.classList.remove("active");
  addCompetitorRoute.classList.remove("active");
  replaceHotelRoute.classList.remove("active");
  hotelbaseRoute.classList.remove("active");
  hotelDetailRoute.classList.add("active");
}

function goBackFromHotelDetail() {
  if (hotelDetailReturnRoute === "hotelbase") {
    showHotelBaseRoute();
    return;
  }

  showCompetitorsRoute();
  if (hotelDetailReturnRoute === "settings") {
    setTab("settings", { force: true });
  }
}

function setTab(nextTab, options = {}) {
  if (dirty && activeTab === "settings" && nextTab !== "settings" && !options.force) {
    showDialog("leave");
    return;
  }

  activeTab = nextTab;
  document.querySelectorAll(".tab").forEach((tab) => {
    const isActive = tab.dataset.tab === nextTab;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
  });
  document.querySelectorAll(".tab-page").forEach((page) => {
    page.classList.toggle("active", page.id === `${nextTab}Page`);
  });
  applyReactorComponents(document.querySelector(".tabs"));
}

function showDialog(mode) {
  modalMode = mode;
  dialogActions.innerHTML = "";

  if (mode === "leave") {
    dialogTitle.textContent = "Сохранить изменения?";
    dialogText.textContent = "Если выйти без сохранения, внесенные данные будут потеряны";
    addDialogButton("Сохранить и уйти", "primary", () => {
      dirty = false;
      hideDialog();
      setTab("competitors", { force: true });
      showToast("Изменения сохранены");
    });
    addDialogButton("Уйти без сохранения", "secondary", () => {
      dirty = false;
      hideDialog();
      setTab("competitors", { force: true });
    });
    addDialogButton("Отменить", "secondary", hideDialog);
  }

  if (mode === "save") {
    dialogTitle.textContent = "Сохранить изменения?";
    dialogText.textContent = "Вы действительно хотите сохранить изменения?";
    addDialogButton("Сохранить", "primary", () => {
      dirty = false;
      hideDialog();
      showToast("Изменения сохранены");
    });
    addDialogButton("Отменить", "secondary", hideDialog);
  }

  if (mode === "replace") {
    dialogTitle.textContent = "Заменить отель?";
    dialogText.textContent = "При смене основной гостиницы будет запущен сбор категорий";
    addDialogButton("Заменить", "primary", () => {
      document.querySelector("#hotelLink").textContent = "Support1 Hotel";
      collectionStatus.classList.remove("hidden");
      dirty = true;
      hideDialog();
      showToast("Запущен сбор категорий");
    });
    addDialogButton("Отменить", "secondary", hideDialog);
  }

  if (mode === "delete") {
    const hotelName = competitors[pendingDeleteIndex]?.[0] || "выбранный отель";
    dialogTitle.textContent = "Удалить отель";
    dialogText.textContent = `Хотите удалить отель ${hotelName}?`;
    addDialogButton("Удалить", "primary", () => {
      if (pendingDeleteIndex !== null) {
        competitors.splice(pendingDeleteIndex, 1);
        renderRows();
      }
      pendingDeleteIndex = null;
      hideDialog();
      showToast("Отель удален");
    });
    addDialogButton("Отменить", "secondary", () => {
      pendingDeleteIndex = null;
      hideDialog();
    });
  }

  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
}

function addDialogButton(label, variant, onClick) {
  const button = document.createElement("button");
  button.className = `btn ${variant}`;
  button.type = "button";
  button.textContent = label;
  button.addEventListener("click", onClick);
  dialogActions.append(button);
}

function hideDialog() {
  modal.classList.add("hidden");
  modal.setAttribute("aria-hidden", "true");
  modalMode = null;
  pendingDeleteIndex = null;
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  toastMessage.textContent = message;
  toast.classList.remove("hidden");
  toastTimer = window.setTimeout(hideToast, 3000);
}

function hideToast() {
  window.clearTimeout(toastTimer);
  toast.classList.add("hidden");
}

function addHotelFromHotelBase() {
  showHotelBaseRoute();
}

function selectHotel(hotelId) {
  const hotel = hotelBaseHotels.find((item) => item.id === hotelId);
  if (!hotel) return;

  document.querySelector("#hotelLink").textContent = hotel.name;
  document.querySelector("#hotelAddress").textContent = hotel.address;
  hotelEmpty.classList.add("hidden");
  hotelFilled.classList.remove("hidden");
  replaceHotelButton.textContent = "Заменить";
  collectionStatus.classList.remove("hidden");
  dirty = true;
  showCompetitorsRoute();
  setTab("settings", { force: true });
  showToast("Отель добавлен из HotelBase. Запущен сбор категорий");
}

function replaceProviderHotel(hotelId) {
  const hotel = competitorHotelCandidates.find((item) => item[0] === hotelId);
  if (!hotel) return;

  document.querySelector("#hotelLink").textContent = hotel[1];
  document.querySelector("#hotelAddress").textContent = hotel[2];
  hotelEmpty.classList.add("hidden");
  hotelFilled.classList.remove("hidden");
  hotelCollectionBadge.classList.remove("hidden");
  collectionStatus.classList.add("hidden");
  replaceHotelButton.textContent = "Заменить";
  dirty = true;
  showCompetitorsRoute();
  setTab("settings", { force: true });
  showToast("добавлено");
}

function applyInitialScenario() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("scenario") === "empty") {
    setTab("settings", { force: true });
    hotelFilled.classList.add("hidden");
    hotelEmpty.classList.remove("hidden");
    replaceHotelButton.textContent = "Добавить";
  }
}

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => setTab(tab.dataset.tab));
});

document.querySelector("#globalBack").addEventListener("click", () => {
  if (hotelDetailRoute.classList.contains("active")) {
    goBackFromHotelDetail();
    return;
  }

  if (addCompetitorRoute.classList.contains("active") || replaceHotelRoute.classList.contains("active") || hotelbaseRoute.classList.contains("active")) {
    showCompetitorsRoute();
  }
});

rows.addEventListener("click", (event) => {
  const target = event.target.closest("button, a");
  if (!target) return;
  event.preventDefault();

  if (target.classList.contains("switch")) {
    if (target.classList.contains("disabled")) {
      return;
    }
    const isEnabled = target.classList.toggle("on");
    showToast(isEnabled ? "Конкурент включен" : "Конкурент выключен");
  }

  if (target.dataset.action === "delete") {
    pendingDeleteIndex = Number(target.dataset.index);
    showDialog("delete");
  }

  if (target.dataset.action === "open-competitor") {
    const hotelName = competitors[Number(target.dataset.index)]?.[0] || "";
    showHotelDetailRoute(getHotelDetailByName(hotelName), "competitors");
  }
});

document.querySelector("#addCompetitorButton").addEventListener("click", () => {
  addHotelsSearch.value = "";
  selectedCandidateIds.clear();
  showAddCompetitorRoute();
});

document.querySelectorAll(".reactor-select .filter-chip").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    const currentFilter = button.closest(".filter-open");
    document.querySelectorAll(".filter-open.open").forEach((filter) => {
      if (filter !== currentFilter) {
        filter.classList.remove("open");
        updateReactorSelectSummary(filter);
      }
    });
    currentFilter.classList.toggle("open");
    updateReactorSelectSummary(currentFilter);
  });
});

document.querySelectorAll(".filter-menu").forEach((menu) => {
  menu.addEventListener("click", (event) => event.stopPropagation());
});

document.querySelectorAll(".reactor-select .filter-menu").forEach((menu) => {
  menu.addEventListener("change", (event) => {
    if (!event.target.matches("input[type='checkbox']")) return;
    updateReactorSelectSummary(menu.closest(".reactor-select"));
  });
});

document.querySelectorAll(".reactor-select .filter-reset").forEach((button) => {
  button.addEventListener("click", () => {
    const selectRoot = button.closest(".reactor-select");
    selectRoot.querySelectorAll("input[type='checkbox']").forEach((checkbox) => {
      checkbox.checked = true;
    });
    updateReactorSelectSummary(selectRoot);
  });
});

document.addEventListener("click", () => {
  document.querySelectorAll(".filter-open.open").forEach((filter) => {
    filter.classList.remove("open");
    updateReactorSelectSummary(filter);
  });
});

addHotelsSearch.addEventListener("input", () => renderAddHotels(addHotelsSearch.value));
addHotelsRows.addEventListener("change", (event) => {
  const checkbox = event.target.closest("input[type='checkbox'][data-id]");
  if (!checkbox || checkbox.disabled) return;
  if (checkbox.checked) {
    selectedCandidateIds.add(checkbox.dataset.id);
  } else {
    selectedCandidateIds.delete(checkbox.dataset.id);
  }
  updateAddSelectedButton();
});
addSelectedCompetitorsButton.addEventListener("click", () => {
  if (selectedCandidateIds.size === 0) return;
  let addedCount = 0;
  selectedCandidateIds.forEach((id) => {
    const candidate = competitorHotelCandidates.find((hotel) => hotel[0] === id);
    if (!candidate || candidate[6]) return;
    competitors.unshift([candidate[1], true, candidate[3], true, candidate[4]]);
    candidate[6] = true;
    addedCount += 1;
  });
  selectedCandidateIds.clear();
  renderRows();
  renderAddHotels(addHotelsSearch.value);
  showCompetitorsRoute();
  setTab("competitors", { force: true });
  showToast(addedCount ? "добавлено" : "Выберите отель для добавления");
});

document.querySelector("#hotelbaseButton").addEventListener("click", addHotelFromHotelBase);
document.querySelector("#addHotelBaseRow").addEventListener("click", () => {
  hotelbaseSearch.value = "";
  renderHotelBaseList("");
  showToast("Открыт сценарий добавления отеля в HotelBase");
});
document.querySelector("#hotelLink").addEventListener("click", (event) => {
  event.preventDefault();
  const hotel = getHotelDetailByName(event.currentTarget.textContent);
  hotel.address = document.querySelector("#hotelAddress").textContent;
  showHotelDetailRoute(hotel, "settings");
});

hotelbaseSearch.addEventListener("input", () => renderHotelBaseList(hotelbaseSearch.value));
hotelbaseList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  event.preventDefault();
  if (button.dataset.action === "open-hotel-detail") {
    const hotel = hotelBaseHotels.find((item) => item.id === button.dataset.id);
    if (hotel) showHotelDetailRoute(getDefaultHotelDetail(hotel.name), "hotelbase");
  }
  if (button.dataset.action === "select-hotel") {
    selectHotel(button.dataset.id);
  }
});

hotelDetailSources.addEventListener("click", (event) => {
  const switchButton = event.target.closest(".switch");
  if (!switchButton) return;
  switchButton.classList.toggle("on");
});

replaceHotelsSearch.addEventListener("input", () => renderReplaceHotels(replaceHotelsSearch.value));
replaceHotelsRows.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action='replace-hotel']");
  if (!button) return;
  replaceProviderHotel(button.dataset.id);
});

replaceHotelButton.addEventListener("click", () => {
  replaceHotelsSearch.value = "";
  showReplaceHotelRoute();
});

currencySelect.addEventListener("change", () => {
  dirty = true;
  currencySelect.classList.add("warning");
  currencyWarning.classList.remove("hidden");
});

document.querySelector("#languageSelect").addEventListener("change", () => {
  dirty = true;
});

document.querySelector("#saveButton").addEventListener("click", () => showDialog("save"));
document.querySelector("#hotelDetailSave").addEventListener("click", () => showToast("Изменения сохранены"));
document.querySelector("#hotelDetailDelete").addEventListener("click", () => showToast("Открыто удаление отеля"));
document.querySelector("#dialogClose").addEventListener("click", hideDialog);
toastClose.addEventListener("click", hideToast);
modal.addEventListener("click", (event) => {
  if (event.target === modal) hideDialog();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modalMode) hideDialog();
});

renderRows();
renderAddHotels();
renderReplaceHotels();
renderHotelBaseList();
applyInitialScenario();
applyReactorComponents();
updateAllReactorSelectSummaries();
