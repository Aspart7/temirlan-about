# Temirlan Rakhym — Engineering Portfolio (`temirlan-about`)

Персональное интерактивное портфолио ([temirlan-about.vercel.app](https://temirlan-about.vercel.app)) на **Next.js 15 (App Router)**, **TypeScript** и **Tailwind CSS** с поддержкой **4 языков (`RU | EN | KK | ZH`)**.

## Ключевые особенности
- **Два режима на одной странице:** инженерный Dark Studio и компактный 1-страничный A4 **Recruiter Brief** (`?view=brief`, экспорт в PDF).
- **Флагман 01 — Единый 3-в-1 Pre-Release Site Auditor** ([pre-release-auditor.vercel.app](https://pre-release-auditor.vercel.app)): интерактивная X-Ray-линза, сравнение `Grade C (60/100)` vs `Grade A+ (100/100)`, схема объединения UX/OWASP/E2E модулей и мини-лончер живой проверки.
- **Флагман 02 — Decentrathon 6.0 (`Team Toak`, QLoRA 14B)**: график ускорения инференса и обучения + ссылки на код и отчёт.
- **Command Palette (`Ctrl+K` / `⌘K`)** для навигации, переключения языков/режимов и быстрого копирования контактов.
- **Образование и проверяемые сертификаты** с верификационными ссылками.

## Локальный запуск

```bash
npm install
npm run dev
```

## Проверка

```bash
npm run typecheck
npm run lint
npm run build
node scripts/verify-v5.mjs http://127.0.0.1:3110
```
