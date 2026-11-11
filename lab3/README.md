# Лабораторна робота №3

**Тема:** Розробка веб-сторінки з графічними елементами та мультимедіа.

**Варіант:** 2 (парний номер у журналі) — карта «Музеї та театри Львова».

## Мета роботи

Навчитися створювати веб-сторінки з графічними елементами та мультимедіа
(зображеннями, відео, аудіо, `iframe`), а також працювати з вітками Git.

## Що зроблено

Створено сторінку `lab3/index.html`, яка містить:

1. Заголовок `h1` з назвою YouTube-каналу IT коледжу Львівської політехніки.
2. Секцію з логотипом коледжу висотою `300px`.
3. Секцію з описом коледжу та кнопкою «Підписатися».
4. Секцію з відео `.mp4` (тег `<video>`): висота `540px`, ширина `80%`.
5. Секцію з аудіофайлом `.m4a` (тег `<audio>`).
6. Секцію з YouTube-відео про навчання в коледжі (тег `<iframe>`).
7. Секцію з картою «Музеї та театри Львова» (Google My Maps, тег `<iframe>`).
8. Блок `aside` зі списком із 5 прев'ю відео з каналу, оформлених посиланнями.

На головній сторінці `index.html` додано посилання на `lab3/index.html`.

## Як замінити карту на власну

У `lab3/index.html` карта вставлена через `<iframe>` з публічної карти Google My Maps.
Щоб використати власну карту «Музеї та театри Львова»:

1. Відкрийте [Google My Maps](https://www.google.com/maps/d/) під своїм Google-акаунтом.
2. Створіть карту, додайте 2 шари («Музеї» та «Театри») і по 5 об'єктів у кожен.
3. Натисніть «Поділитися» → «Вставити карту» та скопіюйте `src` з `<iframe>`.
4. Замініть `src` у секції «Музеї та театри Львова» на отримане посилання.

## Використані теги та атрибути

- `<img src alt height loading>` — логотип коледжу.
- `<video controls preload>` + `<source src type>` — відтворення відео.
- `<audio controls preload>` + `<source src type>` — відтворення аудіо.
- `<iframe src title allow allowfullscreen loading>` — вбудовування YouTube-відео
  та карти Google My Maps.
- `<a href target rel>` — кнопка підписки та посилання на відео.
- `<section>`, `<aside>`, `<main>`, `<header>`, `<footer>` — семантична розмітка.

## Git

```bash
git init -b master
git config --local user.name "okaliuzhniak2023"
git config --local user.email "okaliuzhniak2023@itcollege.lviv.ua"

git add index.html README.md
git commit -m "Initial commit"

git checkout -b lab3
git add lab3
git commit -m "lab3: multimedia page with video, audio and Google map"

git checkout master
git merge lab3
```

Після цього репозиторій можна опублікувати на GitHub:

```bash
git remote add origin https://github.com/<username>/ip_labs.git
git push -u origin master
git push origin lab3
```

## Відповіді на питання вихідного контролю

**5.1. Який тег використовується для додавання зображення в HTML?**
Тег `<img>` — порожній (void) елемент, який не має закриваючого тегу.

**5.2. Які атрибути є в тега зображення?**
Основні: `src`, `alt`, `width`, `height`, `loading`, `srcset`, `sizes`,
`title`, `usemap`, `ismap`, `referrerpolicy`, `decoding`, `fetchpriority`.

**5.3. Які типи файлів зображень можна розмістити на веб-сторінці?**
Растрові: JPEG, PNG, GIF, WebP, AVIF, BMP, ICO. Векторні: SVG.

**5.4. Який тег використовується для додавання відео в HTML? Які атрибути у цього тега?**
Тег `<video>`. Атрибути: `src`, `controls`, `width`, `height`, `autoplay`,
`loop`, `muted`, `preload`, `poster`, `playsinline`, `crossorigin`.
Всередині можна використовувати `<source src type>` для кількох форматів.

**5.5. Які типи файлів відео та аудіо ви знаєте?**
Відео: MP4 (H.264, H.265, AV1), WebM (VP8, VP9, AV1), Ogg (Theora).
Аудіо: MP3, AAC/M4A, Ogg (Vorbis, Opus), WAV, FLAC.

**5.6. Який тег використовується для додавання audio в HTML? Які атрибути в цього тега?**
Тег `<audio>`. Атрибути: `src`, `controls`, `autoplay`, `loop`, `muted`,
`preload`, `crossorigin`. На відміну від `<video>`, не підтримує `width`,
`height` і `poster`.

**5.7. Для чого використовують тег `<iframe>`? Що таке контекст перегляду (browsing context)?**
`<iframe>` вбудовує цілий HTML-документ у поточну сторінку. Контекст перегляду —
це середовище, у якому відображається документ: вікно, документ, історія
навігації та походження (origin). Кожен `<iframe>` створює вкладений контекст
перегляду з власним документом.

**5.8. Які атрибути є в тега `<iframe>`?**
`src`, `srcdoc`, `name`, `width`, `height`, `allow`, `sandbox`, `loading`,
`allowfullscreen`, `frameborder`, `referrerpolicy`, `title`.

## Висновок

У ході роботи створено веб-сторінку з графічними та мультимедійними елементами:
зображенням, відео, аудіо, вбудованим YouTube-відео та картою Google My Maps.
Опановано роботу з вітками Git: створення гілки `lab3`, коміт змін, злиття
в основну гілку `master` та підготовку до публікації на GitHub.
