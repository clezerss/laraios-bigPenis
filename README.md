# Aura Premium Source for jinsb

Source для [jinsb](https://github.com/34306/jinsb) (iOS injection tool). Формат: **repo.json + packages/** (готово для jinsb).

## Твики

1. **DuoMode Premium** (`com.aura.duomode`) — iPhone Duo-стиль для всех iPhone: верхняя pill, чистый док, скрытие home bar/точек/лейблов/бейджей, настройка прозрачности статус-бара и дока, куча переключателей.
2. **MacOSMode Premium** (`com.aura.macosmode`) — Mac-style режим (best-effort): верхняя menu bar pill с текстом, чистый док, скрытие лишнего UI, много настроек.
3. **DynamicNotch** (`com.aura.dynamicnotch`) — Dynamic Island-style pill для всех iPhone (включая челки). Есть пресеты под notch / Dynamic Island / small / large, настройки размера/позиции, пульс при открытии приложения.
4. **CatPaw Island** (`com.aura.catpawisland`) — анимация при нажатии на приложение: из верхней island-зоны вылезает стилизованная кошачья лапа (подушечка + пальчики), опускается, хватает и утягивает вверх в island, затем открывается приложение. Есть настройки скорости/размера/задержки запуска.

## Установка в jinsb

Добавь в jinsb → **Sources**:

```text
https://raw.githubusercontent.com/clezerss/laraios-bigPenis/master/repo.json
```

Потом установи твики, включи нужные и нажми **Inject**.

## Важно (честно)

- Это **jinsb script-твики** (JS), не Sileo/Cydia dylib.
- Сделано безопасно (без тяжёлых per-frame хуков, с `try/catch`, `whenGone`, `onSwitch/onPrefs`).
- На этом ПК без iPhone я не могла проверить на живом устройстве — проверена сборка `repo.json` через `make_source.py`.
- Некоторые селекторы/классы SpringBoard могут отличаться по версии iOS; если что-то не сработает — скажи, подправлю.
