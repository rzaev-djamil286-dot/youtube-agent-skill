# Выпуск 1. Как вырастить радужный кристалл?

Текст для озвучки: [script.txt](script.txt). 181 слово, это около 67–79 с при 2,3–2,7 слова в секунду.

Последняя фраза обрывается и перетекает в первую: «…никто не поверит, что» → «этот кристалл никто не красил».

## Упаковка
- **Название:** Как вырастить радужный кристалл?
- **Описание:** Серый металл, плита и три неудачи. Анимация. Не повторяй без взрослых: расплав горячее 271 °C.
- **Хэштеги:** #shorts #висмут #кристалл #химия
- **Первый кадр (он же обложка):** радужный кристалл на ладони Гоши, надпись «НЕ КРАШЕНЫЙ».

## Хуки
Оценка `hookscore.py` по дословному английскому переводу. Это подсказка, а не прогноз.

| Хук | Балл |
| --- | --- |
| Этот кристалл никто не красил. Он вырос из куска серого металла, а цвет проступил сам. | 36 |
| Ты расплавил металл на плите, а радуга не появилась. Вот почему. | 57 |
| Что будет, если расплавить этот металл на своей плите при 271 градусе? | 56 |
| Ты трижды испортишь этот кристалл, прежде чем он станет радужным. | 57 |
| Не выбрасывай этот серый слиток: внутри него спрятана радуга. | 56 |

Берём первый, хотя балл у него не лучший: он показывает результат сразу и замыкает ролик в петлю. Запасной для перезалива: третий.

## Раскадровка и промпты
Пять блоков по 15 с. К каждому прикладывается лист Гоши как референс. Озвучка накладывается в монтаже, от модели берём только звуки.

Начало каждого промпта:
```
Stylized 3D vinyl toy animation, matte painted textures, chunky rounded shapes, warm garage workshop in terracotta and cream, tungsten lamp light, vertical 9:16. Gosha (character reference: curly ginger hair, round green glasses, mustard dungarees, striped t-shirt, thick heat-proof gloves and safety goggles whenever metal is hot). Fast-cut sequence of 6 shots, hard cuts, one clear action per shot, subject in the upper two thirds. Natural sound effects only, no speech, no music. No text, no letters, no numbers.
```

**Блок 1. Чудо и серый слиток** (строки 1–3)
```
1) Macro: an iridescent staircase-shaped bismuth crystal, gold, pink and blue, rotating on Gosha's palm. 2) The crystal flips and becomes a dull grey metal ingot dropping onto a wooden bench with a thud. 3) Gosha lifts the ingot and squints at it. 4) He puts it into a small steel saucepan on a simple electric stove. 5) Macro: the edge of the ingot softens and slides down. 6) Top view: the ingot collapses into a shiny silver puddle.
```
**Блок 2. Замурованы** (строки 4–6)
```
1) Gosha waits beside the pan, chin on hand, clock hands spinning behind him. 2) He knocks a plain grey disc out of the cold pan, disappointed face. 3) Cutaway cross-section of the disc: tiny square stair-step crystals trapped inside solid grey metal. 4) The metal melts again in the pan. 5) Gosha tilts the pan and pours liquid silver metal into a second dry steel pan. 6) Macro: only a few tiny metal crumbs on the pan bottom, Gosha slaps his forehead.
```
**Блок 3. Корка** (строки 7–8)
```
1) Macro: liquid silver surface slowly skins over with a wrinkled matte crust from the edges inward. 2) Cutaway of the pan: solid crust on top, liquid metal below, square crystals growing from the walls. 3) Gosha pokes a hole in the crust with a steel rod. 4) He pours the liquid metal out through the hole into a second dry steel pan. 5) Camera flies into the hollow pan: small dull grey staircase crystals on the walls. 6) Gosha looks inside, half happy, half unconvinced.
```
**Блок 4. Медленно и чисто** (строки 9–11)
```
1) Split view of two pans: the left cools fast with many tiny crystals, the right cools slowly with a few large ones. 2) Gosha turns the stove knob off and leaves the pan on the warm plate. 3) Macro: a steel spoon skims a dull grey film off the liquid, leaving a mirror surface. 4) Gosha's goggles reflect the mirror-bright metal. 5) Diagram-like macro: a cube crystal grows, its edges rising faster than its centre, forming square steps. 6) Time-lapse: a large staircase crystal rises like a tiny ziggurat.
```
**Блок 5. Радуга** (строки 12–14)
```
1) Gosha pours out the last liquid metal. 2) With steel tongs he lifts a big silver staircase crystal out of the pan. 3) Macro: a golden tint spreads across the silver steps. 4) The gold turns to pink, then violet and blue, moving over the steps. 5) Cross-section diagram: a very thin transparent film on metal, thicker in some places, light rays bouncing off in different colours. 6) Cooled crystal rotating on Gosha's palm, exactly like the opening shot.
```

**Надписи в монтаже:** «271 °C» на строке 2; «Расплав обжигает: перчатки, очки, сухая посуда, только со взрослыми» на строке 3, держать не меньше 2 с.

## Факты
Проверено по выдаче поиска, сами страницы из этой сессии не открылись.

| Утверждение | Источник |
| --- | --- |
| Плавится при ~271 °C, домашний опыт на плите | [ScienceInsights](https://scienceinsights.org/how-to-make-bismuth-crystals-at-home/), [Instructables](https://www.instructables.com/Make-Bismuth-Crystals-In-The-Kitchen) |
| Сливать остаток, когда сверху корка, а внутри жидко; поздно = кристаллы замурованы, рано = почти ничего не выросло | [Science Notes](https://sciencenotes.org/how-to-grow-bismuth-crystals/), [ChemFYI](https://chemfyi.com/experiment/bismuth-rainbow-crystal-growing/) |
| Медленное остывание даёт кристаллы крупнее; серую плёнку снимают | те же инструкции |
| Ступеньки: рёбра растут быстрее середины. Цвет: разная толщина плёнки оксида | сводка поиска по статьям о висмуте, среди них [IFLScience](https://www.iflscience.com/chemistry/how-to-make-your-own-bismuth-crystals-at-home/) и [My Modern Met](https://mymodernmet.com/bismuth-crystal/); какая именно страница это говорит, не подтверждено |

Источники расходятся в моменте слива: от первой корки до ~80 % застывшего металла. Поэтому точного времени в сценарии нет.
«Тусклые из-за плёнки с грязью»: упрощение, инструкции советуют её снимать ради цвета и формы.
«Сухая посуда»: общее правило для расплавов (вода вскипает и разбрызгивает металл), отдельный источник не искал.

## Смета Higgsfield (запрос цены 01.01.2027)
| Что | Кредиты |
| --- | --- |
| Лист Гоши, до 4 вариантов | 1–4 |
| Озвучка | около 2 |
| Музыка, 70 с | около 10 |
| Видео MAGI-2 1080p, 5 блоков | 187,5 (37,5 за блок) |
| Вторая попытка для каждого блока | ещё до 187,5 |
| **Итого, потолок** | **около 400** |

Тот же объём на Seedance 2.6: 525 кредитов за одну попытку в 720p, 1 200 в 1080p.
