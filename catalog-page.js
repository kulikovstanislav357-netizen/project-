const catalogItems = [
  {
    position: 1,
    name: "Космические шахматы",
    price: 1200,
    specs: "1200 ₽ · Настольная игра для 2 игроков",
    description: "Футуристический набор шахмат для любителей стратегии",
    image: "images/item1.png"
  },
  {
    position: 2,
    name: "Фикус",
    specs: "Высота 40 см · яркий свет",
    description: "Зелёные листья для просторного места",
    image: "images/item1.png"
  },
  {
    position: 3,
    name: "Сансевиерия",
    specs: "Высота 30 см · полутень",
    description: "Компактное растение для рабочего стола",
    image: "images/item1.png"
  }
];

const listContainer = document.querySelector("#catalog-list");
const searchInput = document.querySelector("#search");
const statusText = document.querySelector("#status");
const STORAGE_KEY = "catalog_search_query";

function renderCatalog(items) {
  if (!listContainer) return;
  listContainer.replaceChildren();

  for (const item of items) {
    const card = document.createElement("article");
    card.className = "product-card";

    if (item.image) {
      const img = document.createElement("img");
      img.src = item.image;
      img.alt = item.name;
      img.className = "plant-img";
      card.append(img);
    }

    const title = document.createElement("h3");
    title.textContent = item.name;

    const specs = document.createElement("p");
    specs.textContent = item.specs;

    const desc = document.createElement("p");
    desc.textContent = item.description;

    card.append(title, specs, desc);
    listContainer.append(card);
  }

  if (statusText) {
    statusText.textContent = items.length > 0
      ? `Найдено позиций: ${items.length}`
      : "По вашему запросу ничего не найдено";
  }
}

function applySearch(queryText) {
  const query = String(queryText).trim().toLowerCase();
  const filtered = catalogItems.filter((item) =>
    item.name.toLowerCase().includes(query)
  );
  renderCatalog(filtered);
}

if (searchInput) {
  const savedQuery = localStorage.getItem(STORAGE_KEY) || "";
  searchInput.value = savedQuery;
  applySearch(savedQuery);

  searchInput.addEventListener("input", () => {
    const currentQuery = searchInput.value;
    localStorage.setItem(STORAGE_KEY, currentQuery);
    applySearch(currentQuery);
  });
} else {
  renderCatalog(catalogItems);
}
