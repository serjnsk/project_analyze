[← На главную](../README.md)

# 04 · План выхода

## Цель

**5 000–8 000 кликов в месяц, оценка по уровню июня–июля.** Прежние 85 000 не вернутся: 77 251 из 85 054 (91 %) в июле дали серые темы: 18+, аккаунты, накрутка.

| Месяц 2026 | Клики без серых тем |
|---|---|
| Январь | 23 073 |
| Март | 12 527 |
| Май | 10 493 |
| Июль | 7 803 |
| Октябрь | 832 |

С января по июль остальной сайт потерял 66 % до фильтра. Снятие фильтра этого не исправит.

## Этап 1. До 31 декабря

1. [Закрыть для Google](#какие-страницы-закрываем-и-почему) тегом `noindex` 249 профилей авторов.
2. [Ускорить деиндексацию](#как-ускорить-деиндексацию-каталога) каталога: 1 643 страницы.
3. [Скрыть партнёрские ссылки](#редиректы-302) `/recommend/` и исправить редиректы 302.
4. [Открыть](#что-открыть) 24 статьи.
5. [Переписать](#что-переписать) 28 копий.

**Полезные страницы остаются в Google. В Коннекте закрываем профили авторов и переписываем статьи, где больше половины текста уже есть на другой странице.**

### Какие страницы закрываем и почему

Способ один: тег `<meta name="googlebot" content="noindex">` в `<head>`. Страница отвечает 200, для читателей и Яндекса открыта, из Google уходит после переобхода. В robots.txt не закрываем: Google не увидит тег.

| Страницы | URL | Почему | Тег `googlebot` | Клики за 30 дней | В индексе 27.12 |
|---|---|---|---|---|---|
| **Закрыть для Google** | | |  | | |
| [Профили авторов](05-table.md?dec=1) | 249 | Почти нет текста: медиана 85 слов. Так же закрыты на [Timeweb Community](09-timeweb.md) | поставить `noindex` | 3 | не проверяли |
| **Закрыты для Google, ждут переобхода** | | |  | | |
| [Карточки сервисов](05-table.md?dec=0&sec=1) | 1 187 | Массовый выпуск с 8 июля: каталог дал 1 296 из 1 655 страниц, добавленных перед первым ударом. На 495 карточках чужие отзывы в машинном переводе. Пример: [Fotor](https://www.directline.pro/service/fotor-2/) | `noindex, nofollow` | 6 | 114 из 118 |
| [Отзывы о сервисах](05-table.md?dec=0&sec=3) | 424 | На 413 чужие отзывы в машинном переводе. Пример: [Digen AI](https://www.directline.pro/service/digen-ai/otzyvy/) | `noindex, nofollow` | 0 | 34 из 39 |
| [Категории каталога](05-table.md?dec=0&sec=2) | 32 | Списки закрытых карточек. Пример: [хостинги](https://www.directline.pro/web-services/hostingi/) | `noindex, nofollow` | 4 | 3 из 3 |
| [Статьи о накрутке](05-table.md?dec=0&sec=0&top=0) | 67 | Риск блокировки Роскомнадзором, не Google. Тег `googlebot` от неё не защищает: для читателей и Яндекса страницы открыты. [Откроем после каталога](#после-этапа-1-ждём-выхода-из-под-фильтра) | `noindex, nofollow` | 427 | 31 из 67 |
| [Услуги по городам](05-table.md?dec=0&sec=12) | 82 | Один шаблон: страницы городов повторяют друг друга на 83 % (выборка из 12). Закрыты командой | `noindex` | 2 | 70 из 82 |

Каталог проверен выборкой, остальные группы целиком: [333 страницы с датой обхода](../data/noindex_check_2026-12-27.csv).

- **Профили:** тег поставить в шаблон `/connect/user/`.
- **Граница:** новые решения только в `/connect/`. Повторы в услугах, городских страницах и блоге не трогаем.

### Как ускорить деиндексацию каталога

noindex стоит на всех 1 643 страницах каталога. Из 160 проверенных в индексе ещё 151, после 18.12 Google зашёл на 6. Мешают две вещи:

- **`nofollow` в том же теге.** В задаче на закрытие был только `noindex`, на сайте стоит `noindex, nofollow`, поэтому бот [не переходит по ссылкам](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag) с категорий на карточки.
- **Старые даты в карте сайта.** Дату с 18.12 имеют 8 адресов каталога из 1 641, у остальных в основном июль и август: Google не видит, что страницы изменились.

| Шаг | Что сделать |
|---|---|
| 1. Тег | В шаблонах карточек, отзывов и категорий заменить `noindex, nofollow` на `noindex` |
| 2. Даты | В `web_service-sitemap.xml`, `web_service_review-sitemap.xml` и `service_category-sitemap.xml` поставить `lastmod` днём замены тега |
| 3. Временная карта | `sitemap-noindex.xml`: 1 725 закрытых страниц (каталог и города) и 249 профилей с датой закрытия. Накрутку не включать: её откроем. Отправить только в Search Console, в robots.txt не добавлять: для Яндекса каталог открыт |
| 4. Ручной запрос | Проверка URL → «Запросить индексирование»: сначала [главная каталога](https://www.directline.pro/web-services/) и категории, с них бот дойдёт до карточек, затем карточки с показами. [Есть дневная квота, повторный запрос не ускоряет](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl) |
| 5. Старая карта | `sitemap-google.xml` удалить с сервера и из Search Console, 301 оставить: 3 317 адресов с редиректом занимают очередь обхода |
| 6. Контроль | Раз в неделю проверять все 1 643 страницы через URL Inspection API, [лимит 2 000 в день](https://developers.google.com/webmaster-tools/limits). Сегодня в индексе 94 % выборки, ориентир меньше 10 % |

- **Срок:** до 31 декабря запускаем. Переобход занимает [от нескольких дней до нескольких недель](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl), для малозаметных страниц [месяцы](https://developers.google.com/search/docs/crawling-indexing/block-indexing).
- **Не заменяет переобход:** «Удаления» в Search Console [скрывают страницы из выдачи примерно на полгода](https://support.google.com/webmasters/answer/9689846), Indexing API [только для вакансий и трансляций](https://developers.google.com/search/apis/indexing-api/v3/quickstart).

### Редиректы 302

Партнёрские ссылки идут через `/recommend/`: адрес на нашем сайте отвечает 302 и ведёт к партнёру. Такие ссылки есть во всех 200 проверенных статьях, медиана 21 на статью. Раздел закрыт в robots.txt, поэтому Google видит ссылку, но не видит редирект: 1 472 адреса уже в индексе, ещё 7 578 URL заблокированы, в основном они же. Причиной обвала не считаем.

| Шаг | Что сделать | Когда |
|---|---|---|
| 1. Ссылки | Убрать `/recommend/` из HTML во всех шаблонах, переход открывать скриптом по клику, одинаково для людей и бота. В коде хранить только номер ссылки. Примеры: [Аналоги ChatGPT](https://www.directline.pro/connect/p/analogi-chatgpt/) 59 ссылок, [Drag Racing](https://www.directline.pro/connect/p/drag-racing-donat/) 23 | до 31 декабря |
| 2. Код ответа | Заменить 302 на 301. При 302 Google [оставляет в результатах исходный адрес, при 301 показывает целевой](https://developers.google.com/search/docs/crawling-indexing/301-redirects). Запрет кеширования в ответе уже стоит, партнёра можно будет менять | до 31 декабря |
| 3. robots.txt | Снять `Disallow: /recommend/`, чтобы Google увидел 301 и убрал старые адреса | когда в индексе останется меньше 10 % каталога: иначе около 9 000 редиректов займут очередь обхода |
| 4. Закрыть обратно | Вернуть `Disallow` | когда старые адреса уйдут из индекса |

### Что открыть

24 статьи Коннекта закрыты в декабре за тему, а тема не основание. Снять `noindex, nofollow` и обновить `lastmod`. За 30 дней 80 кликов, 19 из 24 ещё в индексе. [Chai AI](https://www.directline.pro/connect/p/chai-kupit-podpisku/) сначала переписать: 65 % текста есть в статье о [Freepik](https://www.directline.pro/connect/p/freepik-kupit-podpisku/).

- **Знакомства и ИИ-персонажи, 6:** [аналоги Character AI](https://www.directline.pro/connect/p/analogi-character-ai/) (72 клика), [Polybuzz](https://www.directline.pro/connect/p/polybuzz-kupit-podpisku/), [Emochi](https://www.directline.pro/connect/p/emochi-kak-kupit-podpisku-v-rossii/), [Chai AI](https://www.directline.pro/connect/p/chai-kupit-podpisku/), [Twinby](https://www.directline.pro/connect/p/twinby-podpiska/), [Pure](https://www.directline.pro/connect/p/pure-kupit-podpisku/).
- **Продвижение и ссылки, 6:** [сервисы для покупки ссылок](https://www.directline.pro/connect/p/servisy-dlya-pokupki-ssylok/), [крауд-маркетинг](https://www.directline.pro/connect/p/servisy-kraud-marketinga/), [партнёрки для арбитража](https://www.directline.pro/connect/p/arbitrazh-trafika-partnerskie-programmy/), [раскрутка Телеграм](https://www.directline.pro/connect/p/kak-raskrutit-telegram-v-2026/), [буст канала](https://www.directline.pro/connect/p/bust-v-telegram/), [рассылка в Instagram](https://www.directline.pro/connect/p/rassylka-v-direct-instagram/).
- **Дипфейки, 3:** [дипфейк-боты](https://www.directline.pro/connect/p/dipfejk-bot-tg/) (7 кликов), [замена лица](https://www.directline.pro/connect/p/nejroset-dlya-zameny-licza/), [клонирование голоса](https://www.directline.pro/connect/p/klonirovat-golos-nejroset/).
- **Обход детекторов ИИ и уникальность, 3:** [убрать следы ИИ](https://www.directline.pro/connect/p/kak-ubrat-sledy-ii-v-tekste/), [нейросети для уникальности](https://www.directline.pro/connect/p/nejroseti-dlya-povysheniya-unikalnosti-teksta/), [заказать повышение уникальности](https://www.directline.pro/connect/p/gde-zakazat-povyshenie-unikalnosti/).
- **Криптообменники, 3:** [легальные в России](https://www.directline.pro/connect/p/legalnye-kriptoobmenniki-v-rossii/), [онлайн](https://www.directline.pro/connect/p/kriptoobmennik-onlajn/), [в Москве](https://www.directline.pro/connect/p/kriptoobmennik-moskva/).
- **Ставки, 2:** [ИИ для ставок на спорт](https://www.directline.pro/connect/p/ii-dlya-stavok-na-sport/), [на футбол](https://www.directline.pro/connect/p/ii-dlya-stavok-na-futbol/).
- **Биржи, 1:** [биржи дизайнеров](https://www.directline.pro/connect/p/birzhy-dizaynerov/).

### Что переписать

[28 копий](08-content.md#копии): текст заново под свою тему, статьи остаются в Google. Остальные 3 251 страницу не трогаем: [сводная таблица](05-table.md).

## После этапа 1: ждём выхода из-под фильтра

- **Накрутка:** открыть [67 статей](05-table.md?dec=0&sec=0&top=0), когда в индексе останется меньше 10 % каталога. Снять `noindex, nofollow`, отменить временные удаления в Search Console, обновить `lastmod`. Две копии сначала переписать: [репосты ВК](https://www.directline.pro/connect/p/nakrutka-repostov-vk/) (63 % текста есть в статье о репостах в Тик Ток) и [репосты в Тик Ток](https://www.directline.pro/connect/p/nakrutka-repostov-tik-tok/) (52 % есть в статье о [комментариях](https://www.directline.pro/connect/p/nakrutka-kommentariev-v-tik-tok/)).
- **Качество контента:** продолжаем публикации в Коннекте и работу над ними.
- **Признак выхода:** показы без серых тем растут с нынешних 1 200 в день. Смотрим раз в неделю и после каждого spam-апдейта.
- **Срок:** [месяцы](https://developers.google.com/search/docs/appearance/spam-updates), без гарантии.

## Не делать

- Переносить этот контент на другой домен, поддомен или папку.
- 301 с удалённых серых страниц.
- Третий Disavow.
- Менять всё сразу после закрытия: не будет видно, что сработало.

## Риск

Ставка на закрытие каталога и накрутки 18.12. Если фильтр держится на общем объёме однотипных статей, этого не хватит. По данным не решить: в августе статьи с витриной потеряли 92 % показов, остальные 90 %.

## Что уже сделано

| Дата | Действие | Результат |
|---|---|---|
| 31.08.2026 | Disavow | эффекта не видно |
| 31.08 | 503 на главной статье 18+ | выпала из индекса за пару дней |
| 03–18.09 | 18+ и аккаунты вынесены на gdeconvert.com с 301 | на 22.09 у нового сайта 243 единицы трафика, позиций нет |
| 17.09 | отказ от 301 | адреса отдают 404 |
| 09.11–16.12 | массовый выпуск ИИ-статей | в Google без изменений |
| 27.11–03.12 | второй Disavow | эффекта не видно |
| к 14.12 | письмо в Google | данных об ответе нет |
| 14.12 | пустые профили закрыты от индексации | рано судить |
| 18.12 | каталог и накрутка: тег `googlebot: noindex, nofollow` | рано судить |
| 21.12 | удаление и закрытие ещё 266 страниц | в работе |

Каталог и накрутка закрыты 18.12 одновременно, раздельно их эффект не оценить.

---

[← Причины](03-causes.md) · [← На главную](../README.md) · [Дальше: Сводная таблица →](05-table.md)
