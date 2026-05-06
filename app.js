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
    name: "Отель Йошка 118",
    address: "г. Йошкар-Ола, Республика Марий Эл",
    id: "HB-118",
    priceSources: "Форма бронирования, Яндекс Путешествия, Agoda",
    reviewSources: "Яндекс Путешествия, Agoda",
  },
  {
    name: "Support1 Hotel",
    address: "г. Казань, Республика Татарстан",
    id: "HB-204",
    priceSources: "Форма бронирования, 2Gis",
    reviewSources: "Яндекс Путешествия, Agoda, 2Gis",
  },
  {
    name: "Patong Beach Resort",
    address: "Patong, Phuket, Thailand",
    id: "HB-512",
    priceSources: "Форма бронирования, Яндекс Путешествия, Agoda",
    reviewSources: "Яндекс Путешествия, Agoda",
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
          <td class="action-col"><button class="delete-btn" data-action="delete" data-index="${index}" aria-label="Удалить ${name}"><span aria-hidden="true"></span></button></td>
        </tr>
      `;
    })
    .join("");
}

function renderHotelBaseList(filter = "") {
  const normalizedFilter = filter.trim().toLowerCase();
  const filteredHotels = hotelBaseHotels.filter((hotel) => {
    const haystack = `${hotel.name} ${hotel.address} ${hotel.id}`.toLowerCase();
    return haystack.includes(normalizedFilter);
  });

  hotelbaseList.innerHTML = filteredHotels
    .map(
      (hotel) => `
        <article class="hotel-card">
          <div>
            <h3>${hotel.name}</h3>
            <p>${hotel.address}</p>
            <div class="hotel-meta">
              <span>ID: ${hotel.id}</span>
              <span>Цены: ${hotel.priceSources}</span>
              <span>Отзывы: ${hotel.reviewSources}</span>
            </div>
          </div>
          <button class="btn primary" data-action="select-hotel" data-id="${hotel.id}">Выбрать</button>
        </article>
      `
    )
    .join("");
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
}

function updateAddSelectedButton() {
  addSelectedCompetitorsButton.disabled = selectedCandidateIds.size === 0;
}

function showCompetitorsRoute() {
  competitorsRoute.classList.add("active");
  addCompetitorRoute.classList.remove("active");
  replaceHotelRoute.classList.remove("active");
  hotelbaseRoute.classList.remove("active");
}

function showAddCompetitorRoute() {
  competitorsRoute.classList.remove("active");
  hotelbaseRoute.classList.remove("active");
  replaceHotelRoute.classList.remove("active");
  addCompetitorRoute.classList.add("active");
  renderAddHotels(addHotelsSearch.value);
  updateAddSelectedButton();
}

function showReplaceHotelRoute() {
  competitorsRoute.classList.remove("active");
  addCompetitorRoute.classList.remove("active");
  hotelbaseRoute.classList.remove("active");
  replaceHotelRoute.classList.add("active");
  renderReplaceHotels(replaceHotelsSearch.value);
}

function showHotelBaseRoute() {
  competitorsRoute.classList.remove("active");
  addCompetitorRoute.classList.remove("active");
  replaceHotelRoute.classList.remove("active");
  hotelbaseRoute.classList.add("active");
  renderHotelBaseList(hotelbaseSearch.value);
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
  showToast("Открыт раздел HotelBase");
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
    hotelbaseSearch.value = hotelName.split(" - ")[0];
    showHotelBaseRoute();
    showToast("Открыт раздел HotelBase");
  }
});

document.querySelector("#addCompetitorButton").addEventListener("click", () => {
  addHotelsSearch.value = "";
  selectedCandidateIds.clear();
  showAddCompetitorRoute();
});

document.querySelectorAll("[data-filter-dropdown]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    const currentFilter = button.closest(".filter-open");
    document.querySelectorAll(".filter-open.open").forEach((filter) => {
      if (filter !== currentFilter) filter.classList.remove("open");
    });
    currentFilter.classList.toggle("open");
  });
});

document.querySelectorAll(".filter-menu").forEach((menu) => {
  menu.addEventListener("click", (event) => event.stopPropagation());
});

document.addEventListener("click", () => {
  document.querySelectorAll(".filter-open.open").forEach((filter) => filter.classList.remove("open"));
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
document.querySelector("#backFromHotelBase").addEventListener("click", showCompetitorsRoute);
document.querySelector("#addHotelBaseRow").addEventListener("click", () => {
  hotelbaseSearch.value = "";
  renderHotelBaseList("");
  showToast("Открыт сценарий добавления отеля в HotelBase");
});
document.querySelector("#hotelLink").addEventListener("click", (event) => {
  event.preventDefault();
  showHotelBaseRoute();
});

hotelbaseSearch.addEventListener("input", () => renderHotelBaseList(hotelbaseSearch.value));
hotelbaseList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action='select-hotel']");
  if (!button) return;
  selectHotel(button.dataset.id);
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
