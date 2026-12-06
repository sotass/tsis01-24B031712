/*
 * Reading list shown on reading.html.
 * Each entry: { title, author, url, cover }.
 * url is NOT shown on the page; it records where the title and cover were checked (tracking parameters removed).
 * cover is optional (path inside src/img/books/); without it a typographic cover is drawn.
 * Titles stay in the language of the edition I read; they are not translated.
 */
window.BOOKS = [
  { title: "Brief Answers to the Big Questions", author: "Stephen Hawking", url: "https://www.marwin.kz/product/hawking-s-brief-answers-to-the-big-questions-182254", cover: "img/books/01.jpg" },
  { title: "Martin Eden", author: "Jack London", url: "https://www.flip.kz/catalog?prod=2883411", cover: "img/books/02.jpg" },
  { title: "This Is Marketing", author: "Seth Godin", url: "https://www.amazon.com/dp/0525540830", cover: "img/books/03.jpg" },
  { title: "Қаныш және ғылыми майдан", author: "Санжар Керімбай, Әділбек Нәби", url: "https://kaspi.kz/shop/p/sanzhar-ker-mbai-d-lbek-n-bi-anysh-zh-ne-ylymi-maidan-123730850/", cover: "img/books/04.jpg" },
  { title: "Демиан", author: "Герман Гессе", url: "https://www.marwin.kz/product/gesse-g-demian-55690", cover: "img/books/05.jpg" },
  { title: "Махаббат, қызық мол жылдар", author: "Әзілхан Нұршайықов", url: "https://www.flip.kz/catalog?prod=5068114", cover: "img/books/06.jpg" },
  { title: "Трансерфинг реальности. Ступень I", author: "Вадим Зеланд", url: "https://www.flip.kz/catalog?prod=45085", cover: "img/books/07.jpg" },
  { title: "The Stranger", author: "Albert Camus", url: "https://www.goodreads.com/en/book/show/49552.The_Stranger", cover: "img/books/08.jpg" },
  { title: "Three Comrades", author: "Erich Maria Remarque", url: "https://books.google.kz/books/about/Three_Comrades.html?id=mbCNEAAAQBAJ", cover: "img/books/09.jpg" },
  { title: "Счастливый карман, полный денег", author: "Дэвид Кэмерон Джиканди", url: "https://www.flip.kz/catalog?prod=6246777", cover: "img/books/10.jpg" },
  { title: "The Swordless Samurai", author: "Kitami Masao", url: "https://www.goodreads.com/book/show/6237982-the-swordless-samurai", cover: "img/books/11.jpg" },
  { title: "Өзбекәлі және мәдени майдан", author: "Санжар Керімбай", url: "https://kaspi.kz/shop/p/ker-mbai-s-zbek-l-zh-ne-m-deni-maidan-114822428/", cover: "img/books/12.jpg" },
  { title: "The Richest Man in Babylon", author: "George S. Clason", url: "https://www.flip.kz/catalog?prod=3318436", cover: "img/books/13.jpg" },
  { title: "Жизнь на продажу", author: "Юкио Мисима", url: "https://www.flip.kz/catalog?prod=2279890", cover: "img/books/14.jpg" },
  { title: "Қош бол, Гүлсары!", author: "Шыңғыс Айтматов", url: "https://www.flip.kz/catalog?prod=2099756", cover: "img/books/15.jpg" },
  { title: "The Miracle Morning", author: "Hal Elrod", url: "https://ozon.kz/product/the-miracle-morning-2449037486/", cover: "img/books/16.jpg" },
  { title: "The Picture of Dorian Gray", author: "Oscar Wilde", url: "https://www.amazon.com/dp/0141439572", cover: "img/books/17.jpg" }
];
