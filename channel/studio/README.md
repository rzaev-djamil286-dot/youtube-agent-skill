# Студия
Ролик целиком делается кодом, без платных сервисов: 3D на three.js в браузере, русский голос, звуки и музыка.

```
bash channel/studio/setup.sh ~/vismut channel/01-vismut
cd ~/vismut
bash make.sh voice    # озвучка и время каждого слова
bash make.sh sheet    # лист кадров для проверки: sheet.jpg
bash make.sh render   # все кадры 1080x1920, 30 к/с
bash make.sh mix      # голос, звуки, музыка
bash make.sh join     # film.mp4
```
Нужны Linux, Node с Playwright и Chromium, Python с numpy и onnxruntime, ffmpeg.

| Файл | Что внутри |
| --- | --- |
| kit.js | фактуры (дерево, кирпич, ткань, металл), Гоша и друзья, руки, ковш, плита, гараж с полками и инструментами, кристаллы, пар, осколки, пыль |
| stage.js | свет, камера и обработка: затенение в щелях, глубина резкости, свечение, цвет, зерно |
| cap.js | съёмка кадров; `node cap.js still 0.3,15.5` снимает отдельные секунды в полном размере |
| voice.py, say.py, asr.sh | голос и проверка распознаванием |

**Новый выпуск:** своя папка с `lines.txt`, `film.js`, `mix.py`. Герой, гараж и инструменты берутся готовыми из `kit.js`. Паузы после строк заданы в `voice.py` (`gap`).

**Права:** голос Silero v5 из [reader-voices](https://github.com/Gandalf-Rus/reader-voices) (MIT), three.js (MIT), шрифт Oswald (OFL). Звуки и музыка синтезированы в `mix.py`.
