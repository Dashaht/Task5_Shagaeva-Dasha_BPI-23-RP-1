// data.js — модуль с данными каталога.
// Только данные, без DOM и без обработчиков событий

// Массив товаров. Минимум 8 штук по заданию
// У каждого — id, название, категория, цена
export const products = [
  { id: 1,  title: "Ноутбук Lenovo IdeaPad", category: "Электроника",     price: 55000 },
  { id: 2,  title: "Смартфон Samsung Galaxy", category: "Электроника",   price: 30000 },
  { id: 3,  title: "Наушники беспроводные",   category: "Электроника",   price: 5000  },
  { id: 4,  title: "Книга «JavaScript для всех»", category: "Книги",      price: 1500  },
  { id: 5,  title: "Книга «CSS на практике»",     category: "Книги",      price: 1200  },
  { id: 6,  title: "Футболка хлопковая",      category: "Одежда",        price: 2000  },
  { id: 7,  title: "Джинсы классические",     category: "Одежда",        price: 4000  },
  { id: 8,  title: "Кофеварка электрическая", category: "Бытовая техника", price: 8000 }
];

// Список категорий строим из данных, чтобы не поддерживать его вручную
// new Set убирает повторы, spread [...] превращает обратно в массив
export const categories = [...new Set(products.map((p) => p.category))];