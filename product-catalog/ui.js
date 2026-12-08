// ui.js — модуль интерфейса
// Отвечает только за создание DOM-элементов по данным

// Создаёт DOM-карточку одного товара и возвращает ее
// textContent используем, чтобы не вставлять данные как HTML
export function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "card";

  const title = document.createElement("h2");
  title.className = "card-title";
  title.textContent = product.title;

  const category = document.createElement("p");
  category.className = "card-category";
  category.textContent = "Категория: " + product.category;

  // Цену форматируем как «55 000 ₽» — toLocaleString удобен для разделителей
  const price = document.createElement("p");
  price.className = "card-price";
  price.textContent = product.price.toLocaleString("ru-RU") + " ₽";

  card.append(title, category, price);
  return card;
}

// Рисует весь список товаров в контейнер
// Если список пуст — показывает сообщение «Товары не найдены»
export function renderProducts(products, gridElement, emptyElement) {
  gridElement.textContent = ""; // очищаем DOM

  if (products.length === 0) {
    emptyElement.hidden = false;
    return;
  }

  emptyElement.hidden = true;

  // fragment уменьшает количество перерисовок DOM
  const fragment = document.createDocumentFragment();
  products.forEach((product) => {
    fragment.appendChild(createProductCard(product));
  });
  gridElement.appendChild(fragment);
}

// Заполняет <select> категориями. Первая опция «Все» уже есть в HTML, ее не трогаем — просто добавляем остальные
export function fillCategorySelect(categories, selectElement) {
  categories.forEach((name) => {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    selectElement.appendChild(option);
  });
}