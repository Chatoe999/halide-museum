<div align="center">

<img src="docs/preview.svg" alt="HALIDE — Museum of Photography" width="100%">

# HALIDE

### Музей современной фотографии

**Галерейное качество показа · кураторская строгость · цифровые экспозиции**

![Next.js 16](https://img.shields.io/badge/Next.js_16-0a0a0a?style=flat-square&logo=nextdotjs&logoColor=white)
![TypeScript 5](https://img.shields.io/badge/TypeScript_5-1c1917?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS_4-292524?style=flat-square&logo=tailwindcss&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-44403c?style=flat-square)
![Prisma · SQLite](https://img.shields.io/badge/Prisma_·_SQLite-57534e?style=flat-square&logo=prisma&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-78716c?style=flat-square)
![License MIT](https://img.shields.io/badge/License_MIT-a8a29e?style=flat-square)

[О проекте](#о-проекте) · [Экспозиция](#экспозиция) · [Интеракции](#шесть-фирменных-интеракций) · [Технологии](#технологии) · [Быстрый старт](#быстрый-старт) · [API](#api)

</div>

---

## О проекте

**HALIDE** — цифровая платформа музея современной фотографии, спроектированная по стандартам офлайн-галереи: крупные отпечатки, минимум интерфейсного декора, максимум фотографии. Платформа поддерживает два кураторских формата — **персональные выставки** одного автора и **тематические групповые экспозиции**, собранные в четыре постоянные коллекции.

За витриной — полноценное музейное хозяйство: карточки художников и их монографии, кураторские эссе, залы и даты экспозиций, лимитированные тиражи печатей с заявками на приобретение, которые сохраняются в базу данных.

### Об изображениях

В репозитории коллекция представлена 21 художественной SVG-плашкой (`scripts/placeholder-art.ts`) — каждая детерминирована и весит около килобайта, поэтому склонированный музей выглядит целостно с первого запуска. Полные фотографии собираются asset-пайплайном: `scripts/generate-images.ts` (генерация кадров через z-ai-web-dev-sdk) и `scripts/export-images.mjs` (PNG → самодостаточный SVG с JPEG в data-URI). Превью в этом README — реальные кадры из работающего музея.

## Экспозиция

### Выставки

| Выставка | Автор | Зал | Даты |
| --- | --- | --- | --- |
| **Silent Meridian** | Anselm Voss | Gallery I — North Wing | 14.06 — 28.09.2025 |
| **The Quiet Hours** | Mara Ellison | Gallery II — West Wing | 10.05 — 24.08.2025 |
| **Concrete Poems** | Jonas Reiter | Gallery III — East Wing | 19.09.2025 — 11.01.2026 |
| **Ghost Botany** | Ines Malraux | Project Room — Lower Floor | с 03.10.2025 |

К каждой выставке написано кураторское эссе (Dr. Elin Hartmann, Tomas Lindqvist, Amara Diallo) — оно раскрывается поверх экспозиции мягким затемнением.

### Монографии

Четыре персональных монографии с портретами авторов: *Silent Meridian* (Hartmann Books, 2024), *The Quiet Hours* (MACK, 2023), *Concrete Poems* (Spector Books, 2022) и *Ghost Botany* (Éditions Xavier Barral, 2021).

### Четыре коллекции

| Коллекция | Работ | Принцип |
| --- | :-: | --- |
| Portraiture | 4 | Близость, терпение и малый театр лица |
| Landscape | 5 | Земля как состояние, а не декорация |
| Documentary | 4 | Архитектура, труд и свидетельство времени |
| Conceptual | 4 | Фотография как сконструированный объект |

### Лимитированные тиражи

10 работ в продаже: ручные желатиносеребряные и архивные пигментные печати, нумерованные тиражи от 5 до 10 экземпляров, цены от €1 400. Каждая карточка оснащена «примеркой рамы» и формой заявки — обращения проходят валидацию и сохраняются в БД.

## Шесть фирменных интеракций

| # | Интеракция | Как реализована |
| :-: | --- | --- |
| 1 | **Кинематографическая карусель** | Автосмена кадров каждые 6,2 с с длинным кросс-раствором **2 200 мс** и медленным дрейфом Ken Burns; HUD со счётчиком, подписью снимка и переключателями |
| 2 | **Полноэкранный просмотр** | Лайтбокс с навигацией **стрелками ← →**, выходом по Esc, счётчиком «03 / 10» и блокировкой скролла страницы |
| 3 | **Курсор с размером печати** | В полноэкранном режиме курсор превращается в рамку, отрисованную в **физическом масштабе тиража** (96 dpi), с подписью «112 × 64 cm — scaled to screen» |
| 4 | **Кураторское эссе** | Текстовый оверлей с точным фейдом **600 мс**, наборной буквицей и подписью куратора |
| 5 | **Примерка багетной рамы** | При наведении на тираж появляется муляж тёмной рамы с глубокой тенью и подписью реальных размеров печати |
| 6 | **Зерно плёнки** | Сайтовое SVG-зерно (feTurbulence, mix-blend overlay) поверх всего — включая лайтбокс; переключатель в шапке сохраняет выбор в localStorage |

## Технологии

| Слой | Выбор |
| --- | --- |
| Framework | **Next.js 16** — App Router, API Routes |
| Язык | **TypeScript 5**, strict typing |
| Стили | **Tailwind CSS 4** + **shadcn/ui** (dialog, input, textarea, label, sonner) |
| Типографика | Cormorant Garamond + Inter через `next/font` |
| Состояние | **Zustand** — лайтбокс, эссе, зерно, активная выставка |
| Данные | **Prisma ORM + SQLite**, REST API Routes |
| Валидация | **Zod** — форма заявки на тираж |
| Ассеты | В репозитории — 21 художественная SVG-плашка; полный фотоматериал собирается пайплайном `generate-images.ts` → `export-images.mjs` |

## Архитектура

```mermaid
flowchart LR
  P["page.tsx"] --> M["MuseumApp"]
  M -- "GET /api/museum" --> A["API Routes"]
  A --> DB[("Prisma · SQLite")]
  M --> S["Zustand store"]
  S --> H["Hero · CinematicCycler"]
  S --> L["Lightbox · ← →"]
  S --> E["EssayOverlay · 600 ms"]
  S --> G["FilmGrain · toggle"]
  M --> SEC["Exhibitions · Photographers · Themes · Prints"]
  SEC -- "POST /api/inquiries" --> A
```

## Структура проекта

```text
halide-museum/
├── prisma/
│   ├── schema.prisma          # Photographer · Exhibition · Work · Inquiry
│   └── seed.ts                # наполнение: 4 автора, 4 выставки, 17 работ
├── scripts/
│   ├── generate-images.ts     # генерация полных кадров коллекции (z-ai-web-dev-sdk)
│   ├── export-images.mjs      # PNG → самодостаточный SVG (JPEG в data-URI)
│   └── placeholder-art.ts     # художественные SVG-плашки коллекции
├── public/
│   └── images/                # works/ · artists/ — плашки/фотографии коллекции
├── src/
│   ├── app/
│   │   ├── api/museum/route.ts      # GET: выставки, авторы, тиражи
│   │   ├── api/inquiries/route.ts   # POST: заявка на тираж (Zod)
│   │   ├── layout.tsx               # шрифты и метаданные
│   │   └── page.tsx
│   ├── components/museum/     # hero, cycler, lightbox, essay, grain, sections…
│   ├── components/ui/         # shadcn/ui
│   └── lib/                   # типы, тема музея, zustand-store, prisma-клиент
└── docs/
    └── preview.svg            # превью для README
```

## Быстрый старт

```bash
bun install
cp .env.example .env
bun run db:push        # создать SQLite-базу
bun prisma/seed.ts     # наполнить музей коллекцией
bun run dev            # → http://localhost:3000
```

## API

| Метод | Маршрут | Описание |
| :-: | --- | --- |
| `GET` | `/api/museum` | Выставки с работами, фотографы с монографиями, тиражи в продаже |
| `POST` | `/api/inquiries` | Заявка на приобретение печати: `workId`, `name`, `email`, `message?` |

## Лицензия

[MIT](LICENSE). Фотографии, имена художников и тексты выставок — вымышленные, созданы специально для этого проекта.

---

<div align="center">

<sub><b>HALIDE — Museum of Photography</b> · a digital museum of contemporary photography built with Next.js 16, TypeScript, Tailwind CSS 4 and Prisma. Single-author exhibitions and themed shows, artist monographs, curator essays and limited-edition prints.</sub>

</div>
