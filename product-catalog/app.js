// app.js — главный модуль (точка входа)
// Связывает данные из data.js и отображение из ui.js, хранит состояние интерфейса и обрабатывает события

import { products, categories } from "./data.js";
import { renderProducts, fillCategorySelect } from "./ui.js";

// Ссылки на элементы страницы
const grid         = document.getElementById("grid");
const emptyMessage = document.getElementById("empty");
const searchInput  = document.getElementById("searchInput");
const categorySel  = document.getElementById("categorySelect");
const sortSel      = document.getElementById("sortSelect");

// Состояние интерфейса
// search   — строка поиска (уже в нижнем регистре для удобства)
// category — выбранная категория или "all"
// sort     — "none" | "asc" | "desc"
const state = {
  search: "",
  category: "all",
  sort: "none"
};

// Возвращает массив товаров, отфильтрованный и отсортированный
// по текущему состоянию. Исходный массив products НЕ меняется
function getVisibleProducts() {
  // 1. Фильтрация: поиск + категория
  const visible = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(state.search);
    const matchesCategory =
      state.category === "all" || product.category === state.category;
    return matchesSearch && matchesCategory;
  });

  // 2. Сортировка по цене. filter() уже вернул новый массив, поэтому .sort() безопасно менять — products не затронут
  if (state.sort === "asc") {
    visible.sort((a, b) => a.price - b.price);
  } else if (state.sort === "desc") {
    visible.sort((a, b) => b.price - a.price);
  }

  return visible;
}

// Перерисовывает каталог по текущему состоянию
function update() {
  renderProducts(getVisibleProducts(), grid, emptyMessage);
}

// Обработчики событий
// Поиск — обновляем на каждый ввод
searchInput.addEventListener("input", () => {
  state.search = searchInput.value.trim().toLowerCase();
  update();
});

// Фильтр по категории
categorySel.addEventListener("change", () => {
  state.category = categorySel.value;
  update();
});

// Сортировка по цене
sortSel.addEventListener("change", () => {
  state.sort = sortSel.value;
  update();
});

// Запуск приложения
// Подставляем категории из data.js в <select>
fillCategorySelect(categories, categorySel);

// Первая отрисовка каталога
update();