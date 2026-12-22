#!/usr/bin/env node
// Актуализация рейтинга с Яндекс.Карт (гибрид, задача заказчицы 2026-12-22):
// парсит открытую карточку организации и пишет app/constants/rating.generated.json,
// откуда числа читает app/constants/business.ts.
// Запуск: prebuild перед каждой сборкой + еженедельный schedule в deploy.yml.
// Никогда не роняет сборку: любая ошибка (сеть, капча, разметка) — warning и
// exit 0, остаётся прошлый JSON. URL синхронизирован с business.links.yandexMaps.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ORG_URL =
  process.env.YANDEX_ORG_URL_OVERRIDE ??
  'https://yandex.ru/maps/org/facespaplace/155658698739/';
const OUT = join(
  dirname(fileURLToPath(import.meta.url)),
  '../app/constants/rating.generated.json',
);
const UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';
const TIMEOUT_MS = 20_000;
const RETRIES = 2;

// Скачиваем именно curl (а не fetch): Яндекс фингерпринтит TLS-стек undici
// и уводит запросы node в капчу (проверено 2026-12-21). curl проходит.
function fetchPage() {
  return execFileSync(
    'curl',
    ['-sSL', '--max-time', String(TIMEOUT_MS / 1000), '-A', UA, ORG_URL],
    { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024, timeout: TIMEOUT_MS },
  );
}

// Наша организация среди чужих карточек в payload опознаётся по якорю
// адреса/имени рядом с блоком ratingData (проверено на живой странице 2026-12-20).
function parseRating(html) {
  const re =
    /"ratingData":\{"ratingCount":(\d+),"ratingValue":([0-9.]+),"reviewCount":(\d+)\}/g;
  for (const match of html.matchAll(re)) {
    const context = html.slice(Math.max(0, match.index - 400), match.index);
    if (/Ключевая|FaceSpaPlace|facespaplace/i.test(context)) {
      return {
        count: Number(match[1]),
        value: Number(match[2]),
        reviewsCount: Number(match[3]),
      };
    }
  }
  return null;
}

async function main() {
  let rating = null;
  for (let attempt = 1; attempt <= RETRIES + 1 && !rating; attempt += 1) {
    try {
      const html = fetchPage();
      rating = parseRating(html);
      if (!rating) throw new Error('блок ratingData организации не найден');
    } catch (error) {
      console.warn(
        `[fetch-rating] попытка ${attempt}/${RETRIES + 1} не удалась: ${error.message}`,
      );
      if (attempt <= RETRIES) await new Promise((r) => setTimeout(r, 2000));
    }
  }

  if (!rating) {
    console.warn(
      '[fetch-rating] WARN: рейтинг не получен — сборка идёт с прошлыми числами',
    );
    return;
  }

  const existing = existsSync(OUT)
    ? JSON.parse(readFileSync(OUT, 'utf8'))
    : null;
  const unchanged =
    existing &&
    existing.value === rating.value &&
    existing.count === rating.count &&
    existing.reviewsCount === rating.reviewsCount;
  if (unchanged) {
    console.log(
      `[fetch-rating] без изменений: ${rating.value} · ${rating.count} оценок · ${rating.reviewsCount} отзывов`,
    );
    return;
  }

  const payload = { ...rating, fetchedAt: new Date().toISOString() };
  writeFileSync(OUT, `${JSON.stringify(payload, null, 2)}\n`);
  console.log(
    `[fetch-rating] обновлено: ${rating.value} · ${rating.count} оценок · ${rating.reviewsCount} отзывов`,
  );
}

main();
