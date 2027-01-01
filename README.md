# Aura Premium Source for jinsb

Готовый source-репозиторий для [jinsb](https://github.com/34306/jinsb) (iOS injection tool, arm64e, iOS 26+).

## Что внутри

- **784 твика** (200+ и потом ещё 500+), сгруппированных по секциям: Premium, Dock, Home Screen, Folders, Icons, Status Bar, Lock Screen, Notifications, Widgets, Control Center, Keyboard, System, App Library.
- Флагманский твик **Aura Premium** (`com.aura.premium`) — all-in-one твик с аккуратными настройками (dock, папки, точки страниц, лейблы, home bar, бейджи, виджеты и т.д.).
- Все твики — скриптовые (`tweak.js` + `package.json`), в формате jinsb source.

## Главный премиум-твик: Aura Premium

Что умеет (всё переключается в настройках):
- убрать стекло/фон дока и тень дока;
- скрыть точки страниц;
- скрыть/настроить прозрачность лейблов иконок;
- скрыть home bar;
- сделать фон папок прозрачным / скрыть заголовок папки;
- скрыть бейджи уведомлений;
- скрыть футер виджетов;
- сделать иконки папок более плотными.

### Почему не лагает и не ломается
- Нет тяжёлых хуков «на каждый кадр/лейаут» — только лёгкий хук `SBIconView setIconLabelAlpha:` (вызывается не постоянно).
- Повторное применение — раз в 5 секунд (дёшево), чтобы подхватить новые view после поворота/открытия папки.
- Все обращения к view обёрнуты в `try/catch`, проверяются `null`/наличие.
- Используется `whenGone(...)`, чтобы SpringBoard сам откатывал изменения, если jinsb уйдёт.
- Есть корректная обработка `onSwitch` и `onPrefs` (можно включать/выключать без мусора).

### Почему твики не пропадают после закрытия jinsb
Это поведение самого jinsb для source-скриптов: скрипт живёт в SpringBoard и продолжает работать после закрытия jinsb до респринга (см. README jinsb, раздел "Keeping the tweaks running"). `Aura Premium` и остальные твики в этом репо написаны под эту модель (state в SpringBoard, `whenGone`, периодический re-apply).

## Как установить source в jinsb

1. В jinsb открой вкладку **Sources**.
2. Добавь URL на `repo.json`:

```
https://raw.githubusercontent.com/clezerss/laraios-bigPenis/master/repo.json
```

3. Установи нужные твики, включи их и нажми **Inject**.

> Важно: jinsb нужен именно **собранный** `repo.json` (а не `source.json` шаблона). В этом репо он уже лежит в корне, вместе с папкой `packages/`.

### Сборка source (локально)

```bash
# из репозитория jinsb:
python tools/make_source.py /path/to/jinsb-premium-source -o /path/to/public
# затем опубликуй папку public (GitHub Pages подойдёт)
```

Проверка этого репо:

```bash
python /path/to/jinsb/tools/make_source.py . -o /tmp/aura-built
# => repo.json: 784 tweak(s)
```

## Структура

```text
source.json
tweaks/
  <TweakName>/
    package.json
    tweak.js
```

## Примечания

- Твики рассчитаны на SpringBoard (iOS 26+/jinsb). Конкретные классы могут отличаться между версиями iOS; безопасные твики просто ничего не найдут и не сломают систему.
- После респринга инъекцию нужно выполнить снова (это ограничение jinsb/системы).
- Не тестировалось на реальном устройстве в этом окружении — проверена корректность структуры/сборки source (`make_source.py`) и безопасность паттернов.
