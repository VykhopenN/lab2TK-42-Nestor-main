# Лабораторна робота №5

**Тема:** CSS. Робота з блочною моделлю. Інструменти веб-розробки Developer tools
**Варіант:** 2 — `header#logos_container`

## Мета роботи

Навчитися користуватися інструментом веб-розробки Chrome Developer Tools. На прикладі
сайту <https://lpnu.ua/> дослідити реалізацію селекторів, блочної моделі, шрифтів і
кольорів та відтворити блок `header#logos_container` на власній сторінці.

## Що зроблено

1. Відкрито головну сторінку <https://lpnu.ua/> у Chrome та панель Developer Tools (F12).
2. У панелі **Elements** знайдено елементи `header`. На сторінці їх **5**:
   `#navbar`, `#hero_container`, `#logos_container`, `#featured_container`, `#events_container`.
3. Для 2-го варіанту скопійовано блок `header#logos_container` (три логотипи:
   Tech Startup School, Tech Business School, SID City).
4. Створено `lab5/index.html` (семантичний HTML) і `lab5/css/styles.css`.
5. У Chrome DevTools (панель Elements → вкладка Styles / Computed / Box Model)
   перенесено стилі блочної моделі, шрифтів і кольорів цього блоку та його нащадків.
6. Додано посилання на `lab5/index.html` у меню головної сторінки `index.html`.
7. Виконано merge гілки `lab5` в основну гілку.

Логотипи збережено локально в `lab5/images/`, щоб сторінка не залежала від стороннього сайту.

## Структура

```
lab5/
├── index.html
├── css/
│   └── styles.css
├── images/
│   ├── LPNU_logo_tech-startup-school.png
│   ├── LPNU_logo_tech-business-school.png
│   └── LPNU_logo_SID-city-scientific-park.png
└── README.md
```

## Код CSS (`lab5/css/styles.css`)

```css
/* =========================================================
   Lab5. CSS. Робота з блочною моделлю
   Варіант 2: header#logos_container (сайт https://lpnu.ua/)
   ========================================================= */

/* ---------- Блочна модель: однаковий box-sizing ---------- */
* {
    box-sizing: border-box;
}

/* Bootstrap на сайті lpnu.ua задає html font-size: 10px,
   тому 1rem = 10px */
html {
    font-size: 10px;
}

/* ---------- Шрифти та кольори сторінки ---------- */
body {
    margin: 0;
    font-family: "Roboto", Arial, Helvetica, sans-serif;
    font-size: 1.6rem;
    /* 16px */
    font-weight: 400;
    line-height: 1.42857143;
    color: #333333;
    background-color: #ffffff;
}

a {
    color: #337ab7;
    text-decoration: none;
}

a:hover,
a:focus {
    color: #23527c;
    text-decoration: underline;
}

/* ---------- Контейнер (Bootstrap 3) ---------- */
.container {
    padding-right: 15px;
    padding-left: 15px;
    margin-right: auto;
    margin-left: auto;
}

.container::before,
.container::after {
    display: table;
    content: " ";
}

.container::after {
    clear: both;
}

@media (min-width: 768px) {
    .container {
        width: 750px;
    }
}

@media (min-width: 992px) {
    .container {
        width: 970px;
    }
}

@media (min-width: 1200px) {
    .container {
        width: 1170px;
    }
}

/* ---------- Рядок і колонки ---------- */
.row {
    margin-right: -15px;
    margin-left: -15px;
}

.row::before,
.row::after {
    display: table;
    content: " ";
}

.row::after {
    clear: both;
}

.col-xs-4 {
    position: relative;
    float: left;
    width: 33.3333%;
    min-height: 1px;
    padding-right: 15px;
    padding-left: 15px;
}

/* ---------- Зображення ---------- */
.img-responsive {
    display: block;
    max-width: 100%;
    height: auto;
}

/* ---------- Блок header#logos_container ---------- */
#logos_container {
    /* padding: 0.75rem 0 = 7.5px зверху і знизу */
    padding: 0.75rem 0;
    background-color: #ffffff;
}

#logos_container a {
    text-align: center;
}

#logos_container img {
    width: 150px;
    height: auto;
    margin-right: auto;
    margin-left: auto;
}

@media (min-width: 992px) {
    #logos_container {
        /* padding: 1rem 0 = 10px зверху і знизу */
        padding: 1rem 0;
    }

    #logos_container img {
        width: 175px;
    }
}

/* ---------- Текстова частина сторінки ---------- */
main {
    padding-top: 30px;
    padding-bottom: 10px;
}

main h1 {
    margin: 0 0 15px;
    font-size: 3rem;
    font-weight: 500;
    line-height: 1.2;
}

main p {
    margin: 0 0 12px;
}

footer {
    padding-top: 15px;
    padding-bottom: 30px;
    color: #777777;
    font-size: 1.4rem;
    border-top: 1px solid #eeeeee;
}
```

## Відповіді на питання вихідного контролю

**4.1 Як викликати Developer Tools?**
Натиснути `F12` (або `Ctrl + Shift + I`), чи правою кнопкою миші на елементі сторінки →
«Перевірити» (Inspect).

**4.2 Які панелі доступні у Chrome Developer Tools?**
Elements, Console, Sources, Network, Performance, Memory, Application, Security,
Lighthouse (Audits).

**4.3 Які можливості панелі Elements використано?**
Перегляд дерева DOM, вибір елемента на сторінці, перегляд і редагування HTML та CSS,
перегляд обчислених стилів (Computed) і блочної моделі (Box Model), пошук елементів
(`Ctrl + F`), тимчасова зміна стилів без редагування файлу.

**4.4 Які типи селекторів використано?**
Селектор за ідентифікатором (`#logos_container`), селектор за класом (`.container`,
`.row`, `.col-xs-4`, `.img-responsive`), селектор за тегом (`body`, `a`, `main`, `footer`),
селектор нащадка (`#logos_container img`, `#logos_container a`), псевдокласи
(`:hover`, `:focus`) і псевдоелементи (`::before`, `::after`).

**4.5 Які властивості CSS модуля Block Model використано?**
`width`, `height`, `max-width`, `min-height`, `padding` (`padding-top`,
`padding-right`, `padding-bottom`, `padding-left`), `margin` (`margin-right`,
`margin-left`, `margin-top`, `margin-bottom`), `border-top`, `box-sizing`.

**4.6 Які властивості CSS Fonts використано?**
`font-family`, `font-size`, `font-weight`, `line-height`.

**4.7 Які властивості CSS Color використано?**
`color` (текст), `background-color` (фон), кольори у форматі hexadecimal (`#333333`,
`#ffffff`, `#337ab7`, `#23527c`, `#777777`, `#eeeeee`).

## Висновок

У ході роботи освоєно панель Elements інструменту Chrome Developer Tools: перегляд DOM,
редагування стилів, роботу з вкладками Styles, Computed і Box Model. Досліджено блок
`header#logos_container` сайту <https://lpnu.ua/> та відтворено його на власній сторінці
засобами CSS: контейнер, рядок і три колонки з логотипами, відступи, вирівнювання,
адаптивні розміри та шрифт Roboto. Отриманий блок візуально відповідає оригіналу.
