import type { CategorySlug, Product } from '../types';
import { assetUrl } from '../utils/assetUrl';

export const CATEGORY_CARDS: Array<{
  slug: CategorySlug;
  image: string;
  imageKind: 'studio' | 'interior';
}> = [
  {
    slug: 'table-lamps',
    image: assetUrl('products/table-ceramic-studio.jpg'),
    imageKind: 'interior',
  },
  {
    slug: 'floor-lamps',
    image: assetUrl('products/99798-interior.jpg'),
    imageKind: 'interior',
  },
  {
    slug: 'pendant-lights',
    image: assetUrl('products/99635-interior.jpg'),
    imageKind: 'interior',
  },
  {
    slug: 'wall-sconces',
    image: assetUrl('images/category-sconce.jpg'),
    imageKind: 'interior',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'solis-ceramic-table',
    slug: 'solis-ceramic-table',
    name: { en: 'Solis Table Lamp', ru: 'Настольная лампа Solis' },
    subtitle: {
      en: 'Stoneware Ceramic & Frosted Opal Dome',
      ru: 'Каменная керамика и матовый опаловый купол',
    },
    description: {
      en: 'Wheel-thrown from raw travertine-toned stoneware and crowned with a hand-blown opal dome. A brushed brass collar anchors the silhouette, casting a hushed downward wash over bedside tables and reading plinths.',
      ru: 'Основание выточено вручную из неглазурованной керамики оттенка травертина и увенчано выдувным опаловым куполом. Кольцо из шлифованной латуни связывает пропорции, создавая камерный мягкий свет.',
    },
    category: 'table-lamps',
    materials: ['Ceramic', 'Opal Glass', 'Brass'],
    priceEur: 340,
    featuredRank: 1,
    isNew: true,
    cardImage: assetUrl('products/table-ceramic-studio.jpg'),
    cardImageKind: 'interior',
    images: [
      {
        src: assetUrl('products/table-ceramic-studio.jpg'),
        alt: { en: 'Solis Ceramic Table Lamp studio view', ru: 'Настольная лампа Solis — студийный вид' },
        kind: 'studio',
        glowOrigin: { x: 50, y: 40, radius: 52 },
      },
    ],
    finishes: [
      {
        id: 'travertine-stone',
        name: { en: 'Travertine Stoneware', ru: 'Травертиновая керамика' },
        swatchHex: '#CFC4B2',
        sku: 'LM-TL-101-TRV',
      },
      {
        id: 'brushed-brass',
        name: { en: 'Brushed Brass Collar', ru: 'Шлифованная латунь' },
        swatchHex: '#C5A66B',
        sku: 'LM-TL-101-BRS',
      },
      {
        id: 'matte-black',
        name: { en: 'Matte Graphite Clay', ru: 'Матовый графит' },
        swatchHex: '#282725',
        sku: 'LM-TL-101-BLK',
      },
    ],
    specs: {
      dimensions: {
        en: 'Height 38 cm · Shade Ø 26 cm · Base Ø 13 cm · 2.2 m woven textile cord',
        ru: 'Высота 38 см · Плафон Ø 26 см · Основание Ø 13 см · Текстильный кабель 2,2 м',
      },
      materialsAndCare: {
        en: 'Hand-thrown unglazed stoneware, triple-layered acid-etched opal glass, solid brushed brass ring. Dust with a dry microfiber cloth.',
        ru: 'Неглазурованная каменная керамика ручной работы, трёхслойное матовое опаловое стекло, кольцо из латуни. Протирать сухой микрофиброй.',
      },
      shipping: {
        en: 'Ships from Copenhagen in plastic-free molded pulp packaging within 3–5 business days. Free EU delivery over €350; 30-day returns.',
        ru: 'Отправка из Копенгагена в экологичной упаковке за 3–5 рабочих дней. Бесплатная доставка по ЕС от €350; возврат в течение 30 дней.',
      },
      lightSource: {
        en: 'Integrated dimmable LED · 8W · 720 lm · CRI >95 · 2700K–4000K',
        ru: 'Встроенный диммируемый LED · 8 Вт · 720 лм · CRI >95 · 2700K–4000K',
      },
      weight: '2.9 kg',
    },
  },
  {
    id: 'kuro-reading-floor',
    slug: 'kuro-reading-floor',
    name: { en: 'Kuro Architectural Floor Lamp', ru: 'Торшер Kuro Reading' },
    subtitle: {
      en: 'Dual-Zone Drum Shade & Flexible Reading Spot',
      ru: 'Двухзонный абажур и направленный спот для чтения',
    },
    description: {
      en: 'A slender rectangular steel column balancing a calm linen-graphite drum with a precision articulated reading spotlight. Engineered for quiet lounge corners where both ambient warmth and focused task light are needed.',
      ru: 'Тонкая прямоугольная стойка объединяет спокойный графитовый абажур и точную поворотную лампу для чтения. Создан для уголков отдыха, где нужен как рассеянный вечерний свет, так и направленный луч.',
    },
    category: 'floor-lamps',
    materials: ['Ceramic', 'Brass'],
    priceEur: 520,
    featuredRank: 2,
    cardImage: assetUrl('products/390068-studio.png'),
    cardImageKind: 'studio',
    eveningImage: assetUrl('products/390068-evening.jpg'),
    images: [
      {
        src: assetUrl('products/390068-studio.png'),
        alt: { en: 'Kuro Floor Lamp front elevation', ru: 'Торшер Kuro — студийный вид' },
        kind: 'studio',
        glowOrigin: { x: 52, y: 18, radius: 54 },
      },
      {
        src: assetUrl('products/390068-evening.jpg'),
        alt: { en: 'Kuro Floor Lamp evening study', ru: 'Торшер Kuro — вечернее освещение' },
        kind: 'evening',
        glowOrigin: { x: 51, y: 49, radius: 48 },
      },
    ],
    finishes: [
      {
        id: 'matte-black',
        name: { en: 'Matte Black', ru: 'Матовый чёрный' },
        swatchHex: '#21201E',
        sku: 'LM-FL-390-BLK',
      },
      {
        id: 'brushed-brass',
        name: { en: 'Brushed Brass', ru: 'Шлифованная латунь' },
        swatchHex: '#C2A368',
        sku: 'LM-FL-390-BRS',
      },
      {
        id: 'travertine',
        name: { en: 'Warm Travertine', ru: 'Тёплый травертин' },
        swatchHex: '#D5CBB9',
        sku: 'LM-FL-390-TRV',
      },
    ],
    specs: {
      dimensions: {
        en: 'Height 162 cm · Drum Ø 24 cm · Footplate 24 × 20 cm · Independent dual switches',
        ru: 'Высота 162 см · Абажур Ø 24 см · Основание 24 × 20 см · Раздельные выключатели',
      },
      materialsAndCare: {
        en: 'Powder-coated steel column, matte ceramic-bonded acoustic shade fabric, machined brass reading head swivel.',
        ru: 'Сталь с порошковым покрытием, матовый плотный текстиль, поворотный узел из латуни. Сухая чистка мягкой щёткой.',
      },
      shipping: {
        en: 'Complimentary EU courier delivery included. Dispatched in 3–5 business days with protective foam-free inserts.',
        ru: 'Бесплатная курьерская доставка по ЕС. Отправка за 3–5 рабочих дней в усиленной эко-упаковке.',
      },
      lightSource: {
        en: 'E27 Main (max 15W LED) + 3.5W Integrated Reading Spot · CRI >92',
        ru: 'Основной E27 (до 15 Вт LED) + спот для чтения 3,5 Вт · CRI >92',
      },
      weight: '6.4 kg',
    },
  },
  {
    id: 'lyra-wire-pendant',
    slug: 'lyra-wire-pendant',
    name: { en: 'Lyra Hourglass Pendant', ru: 'Подвес Lyra Hourglass' },
    subtitle: {
      en: 'Brushed Brass Cage & Frosted Opal Cylinder',
      ru: 'Каркас из латуни и цилиндр из опалового стекла',
    },
    description: {
      en: 'Fine vertical brass ribs pinch gently inward around a glowing frosted opal glass core. Suspended cleanly from a minimal canopy, Lyra brings airy graphic rhythm to quiet seating and dining areas.',
      ru: 'Тонкие вертикальные прутья из шлифованной латуни мягко сужаются вокруг матового опалового цилиндра. Воздушный графичный силуэт для спокойной гостиной или обеденной зоны.',
    },
    category: 'pendant-lights',
    materials: ['Brass', 'Opal Glass'],
    priceEur: 365,
    featuredRank: 3,
    isNew: true,
    cardImage: assetUrl('products/99635-studio.png'),
    cardImageKind: 'studio',
    images: [
      {
        src: assetUrl('products/99635-studio.png'),
        alt: { en: 'Lyra Brass Pendant studio cutout', ru: 'Подвес Lyra — студийный вид' },
        kind: 'studio',
        glowOrigin: { x: 50, y: 80, radius: 46 },
      },
      {
        src: assetUrl('products/99635-interior.jpg'),
        alt: { en: 'Lyra Pendant in quiet Scandinavian living room', ru: 'Подвес Lyra в скандинавском интерьере' },
        kind: 'interior',
        glowOrigin: { x: 35, y: 36, radius: 44 },
      },
    ],
    finishes: [
      {
        id: 'brushed-brass',
        name: { en: 'Brushed Brass', ru: 'Шлифованная латунь' },
        swatchHex: '#CAA96A',
        sku: 'LM-PL-635-BRS',
      },
      {
        id: 'matte-black',
        name: { en: 'Matte Black', ru: 'Матовый чёрный' },
        swatchHex: '#1F1E1C',
        sku: 'LM-PL-635-BLK',
      },
      {
        id: 'travertine',
        name: { en: 'Travertine Gold', ru: 'Светлый травертин' },
        swatchHex: '#DCD3C3',
        sku: 'LM-PL-635-TRV',
      },
    ],
    specs: {
      dimensions: {
        en: 'Shade Height 32 cm · Ø 22 cm · Adjustable drop up to 150 cm · Canopy Ø 11 cm',
        ru: 'Высота плафона 32 см · Ø 22 см · Регулируемый подвес до 150 см · Чаша Ø 11 cm',
      },
      materialsAndCare: {
        en: 'Hand-welded brushed brass wire frame, satin-etched borosilicate opal glass diffuser, matte braided cable.',
        ru: 'Сварной каркас из брашированной латуни, матовое боросиликатное опаловое стекло, плетёный кабель.',
      },
      shipping: {
        en: 'Complimentary EU shipping included. Ships within 3–5 business days with ceiling mounting hardware.',
        ru: 'Бесплатная доставка по ЕС включена. В комплекте полный набор потолочного крепежа.',
      },
      lightSource: {
        en: 'E27 LED Filament · 9W · 810 lm · Dimmable · 2700K Warm White',
        ru: 'LED-лампа E27 · 9 Вт · 810 лм · Диммируемая · 2700K Тёплый белый',
      },
      weight: '2.1 kg',
    },
  },
  {
    id: 'kvadrat-oak-floor',
    slug: 'kvadrat-oak-floor',
    name: { en: 'Kvadrat Oak Frame Lamp', ru: 'Торшер Kvadrat Oak' },
    subtitle: {
      en: 'Architectural Steel Frame & Solid European Oak Shelf',
      ru: 'Архитектурная рама из стали и полка из массива дуба',
    },
    description: {
      en: 'Reduced to pure architectural lines: an open matte-black rectilinear frame cradling a solid FSC European oak platform and an exposed warm amber filament globe.',
      ru: 'Чистая архитектурная геометрия: открытый графитовый каркас удерживает полку из массива европейского дуба FSC и открытую тёплую филаментную сферу.',
    },
    category: 'floor-lamps',
    materials: ['Oak'],
    priceEur: 425,
    featuredRank: 4,
    cardImage: assetUrl('products/99798-studio.png'),
    cardImageKind: 'studio',
    images: [
      {
        src: assetUrl('products/99798-studio.png'),
        alt: { en: 'Kvadrat Oak Floor Lamp studio view', ru: 'Торшер Kvadrat — студийный вид' },
        kind: 'studio',
        glowOrigin: { x: 50, y: 20, radius: 50 },
      },
      {
        src: assetUrl('products/99798-interior.jpg'),
        alt: { en: 'Kvadrat Oak Floor Lamp in serene living space', ru: 'Торшер Kvadrat в интерьере гостиной' },
        kind: 'interior',
        glowOrigin: { x: 24, y: 31, radius: 46 },
      },
    ],
    finishes: [
      {
        id: 'natural-oak',
        name: { en: 'Oiled European Oak', ru: 'Натуральный дуб' },
        swatchHex: '#CCA777',
        sku: 'LM-FL-798-OAK',
      },
      {
        id: 'matte-black',
        name: { en: 'Smoked Oak & Black', ru: 'Копчёный дуб и чёрный' },
        swatchHex: '#332C26',
        sku: 'LM-FL-798-SMK',
      },
      {
        id: 'travertine',
        name: { en: 'Travertine Plinth', ru: 'Травертин' },
        swatchHex: '#D8CEBF',
        sku: 'LM-FL-798-TRV',
      },
    ],
    specs: {
      dimensions: {
        en: 'Height 148 cm · Width 22 cm · Depth 22 cm · Solid oak deck 20 × 20 cm',
        ru: 'Высота 148 см · Ширина 22 см · Глубина 22 см · Дубовая полка 20 × 20 см',
      },
      materialsAndCare: {
        en: 'FSC-certified solid oiled oak, architectural powder-coated steel tubing, matte porcelain socket. Re-oil wood annually.',
        ru: 'Массив дуба FSC под натуральным маслом, стальной профиль с матовым покрытием, керамический патрон.',
      },
      shipping: {
        en: 'Ships fully assembled from Copenhagen. Complimentary EU delivery included.',
        ru: 'Поставляется в собранном виде из Копенгагена. Бесплатная доставка по ЕС.',
      },
      lightSource: {
        en: 'E27 Amber Globe G125 LED · 6W · 540 lm · Foot-pedal dimmer included',
        ru: 'Лампа-шар E27 G125 LED · 6 Вт · 540 лм · Ножной диммер в комплекте',
      },
      weight: '4.8 kg',
    },
  },
  {
    id: 'vela-quad-pendant',
    slug: 'vela-quad-pendant',
    name: { en: 'Vela IV Linear Pendant', ru: 'Подвес Vela IV Linear' },
    subtitle: {
      en: 'Four Smoked-Amber & Opal Glass Drops',
      ru: 'Четыре плафона из дымчато-янтарного и опалового стекла',
    },
    description: {
      en: 'Four hand-blown teardrop silhouettes suspended at staggered heights from a matte architectural bar. Dual-layer smoked glass wraps an inner satin opal cylinder for luminous dining table poise.',
      ru: 'Четыре выдувных каплевидных плафона на разной высоте под строгой потолочной планкой. Двухслойное дымчатое стекло с внутренним опаловым диффузором идеально для обеденного стола.',
    },
    category: 'pendant-lights',
    materials: ['Opal Glass', 'Brass'],
    priceEur: 680,
    featuredRank: 5,
    cardImage: assetUrl('products/390537-studio.png'),
    cardImageKind: 'studio',
    images: [
      {
        src: assetUrl('products/390537-studio.png'),
        alt: { en: 'Vela IV Linear Pendant studio view', ru: 'Подвес Vela IV — студийный вид' },
        kind: 'studio',
        glowOrigin: { x: 50, y: 78, radius: 58 },
      },
      {
        src: assetUrl('products/390537-interior.jpg'),
        alt: { en: 'Vela IV suspended above oak dining table', ru: 'Подвес Vela IV над дубовым столом' },
        kind: 'interior',
        glowOrigin: { x: 48, y: 45, radius: 56 },
      },
      {
        src: assetUrl('products/390537-detail.png'),
        alt: { en: 'Vela smoked glass close-up detail', ru: 'Деталь плафона из дымчатого стекла' },
        kind: 'studio',
        glowOrigin: { x: 49, y: 72, radius: 52 },
      },
    ],
    finishes: [
      {
        id: 'smoked-amber',
        name: { en: 'Smoked Amber Brass', ru: 'Дымчатая латунь' },
        swatchHex: '#A78B67',
        sku: 'LM-PL-537-AMB',
      },
      {
        id: 'matte-black',
        name: { en: 'Matte Black Canopy', ru: 'Матовый чёрный' },
        swatchHex: '#1E1D1B',
        sku: 'LM-PL-537-BLK',
      },
      {
        id: 'opal-clear',
        name: { en: 'Frosted Opal', ru: 'Матовый опал' },
        swatchHex: '#EAE6DE',
        sku: 'LM-PL-537-OPL',
      },
    ],
    specs: {
      dimensions: {
        en: 'Bar Length 96 cm · Shade Ø 18 cm × 4 · Max drop 150 cm (individually adjustable)',
        ru: 'Длина планки 96 см · Плафон Ø 18 см × 4 · Высота до 150 см (регулируется раздельно)',
      },
      materialsAndCare: {
        en: 'Mouth-blown vapor-tinted borosilicate glass, frosted inner opal cylinders, powder-coated steel bar. Wipe with lint-free cloth.',
        ru: 'Выдувное тонированное боросиликатное стекло, внутренние матовые цилиндры, стальная планка.',
      },
      shipping: {
        en: 'White-glove double-boxed parcel included free across the EU. Ships in 3–5 business days.',
        ru: 'Бесплатная бережная доставка в двойной коробке по всему ЕС. Отправка за 3–5 рабочих дней.',
      },
      lightSource: {
        en: '4 × E27 LED · 4 × 7W · 2400 lm total · Triac dimmable',
        ru: '4 × E27 LED · 4 × 7 Вт · 2400 лм суммарно · Поддержка диммирования',
      },
      weight: '5.9 kg',
    },
  },
  {
    id: 'nori-oak-table',
    slug: 'nori-oak-table',
    name: { en: 'Nori Turned Oak Table Lamp', ru: 'Настольная лампа Nori Oak' },
    subtitle: {
      en: 'Lathe-Turned Pale Oak & Matte Dome Shade',
      ru: 'Точёный светлый дуб и матовый металлический купол',
    },
    description: {
      en: 'A tactile cone of solid pale European oak rises to a slim brushed-brass stem beneath a wide architectural dome. Designed to pool quiet warmth across work desks and low oak credenzas.',
      ru: 'Тактильный конус из массива светлого европейского дуба переходит в тонкий латунный шток под широким куполом. Даёт ровный тёплый круг света для рабочего стола или консоли.',
    },
    category: 'table-lamps',
    materials: ['Oak', 'Brass'],
    priceEur: 295,
    featuredRank: 6,
    cardImage: assetUrl('products/table-oak-studio.jpg'),
    cardImageKind: 'interior',
    images: [
      {
        src: assetUrl('products/table-oak-studio.jpg'),
        alt: { en: 'Nori Oak Table Lamp studio view', ru: 'Настольная лампа Nori Oak — студийный вид' },
        kind: 'studio',
        glowOrigin: { x: 50, y: 46, radius: 52 },
      },
    ],
    finishes: [
      {
        id: 'matte-black',
        name: { en: 'Matte Black & Oak', ru: 'Чёрный и светлый дуб' },
        swatchHex: '#201F1D',
        sku: 'LM-TL-102-BLK',
      },
      {
        id: 'brushed-brass',
        name: { en: 'Brushed Brass & Oak', ru: 'Латунь и светлый дуб' },
        swatchHex: '#C6A66C',
        sku: 'LM-TL-102-BRS',
      },
      {
        id: 'travertine',
        name: { en: 'Sandstone & Oak', ru: 'Песчаник и дуб' },
        swatchHex: '#D8CEBF',
        sku: 'LM-TL-102-TRV',
      },
    ],
    specs: {
      dimensions: {
        en: 'Height 41 cm · Shade Ø 28 cm · Base Ø 12 cm · Inline tactile brass dimmer',
        ru: 'Высота 41 см · Купол Ø 28 см · Основание Ø 12 см · Тактильный латунный диммер',
      },
      materialsAndCare: {
        en: 'Lathe-turned FSC pale European oak finished with matte soap oil, spun aluminum dome, solid brass stem.',
        ru: 'Точёный европейский дуб FSC под матовым маслом, штампованный алюминиевый купол, латунный шток.',
      },
      shipping: {
        en: 'Ships within 3–5 business days. Add €55 more to unlock complimentary EU shipping.',
        ru: 'Отправка за 3–5 рабочих дней. Бесплатная доставка по ЕС при заказе от €350.',
      },
      lightSource: {
        en: 'Integrated warm-dim LED · 9W · 780 lm · CRI >95 · 2700K',
        ru: 'Встроенный диммируемый LED · 9 Вт · 780 лм · CRI >95 · 2700K',
      },
      weight: '2.4 kg',
    },
  },
  {
    id: 'stela-column-floor',
    slug: 'stela-column-floor',
    name: { en: 'Stela V Monolith Lamp', ru: 'Торшер Stela V Monolith' },
    subtitle: {
      en: 'Five-Column Brushed Brass & Opal Cube Towers',
      ru: 'Пять колонн из латуни и графита с опаловыми вершинами',
    },
    description: {
      en: 'Inspired by Nordic basalt formations, five staggered vertical columns in brushed brass and slate rise from a weighted monolith plinth, each capped with a glowing frosted opal glass diffuser.',
      ru: 'Вдохновлённый северными базальтовыми колоннами, силуэт из пяти вертикальных стержней из латуни и сланца венчают светящиеся кубы из матового опалового стекла.',
    },
    category: 'floor-lamps',
    materials: ['Brass', 'Opal Glass'],
    priceEur: 640,
    featuredRank: 7,
    isNew: true,
    cardImage: assetUrl('products/39908-studio.png'),
    cardImageKind: 'studio',
    eveningImage: assetUrl('products/39908-evening.jpg'),
    images: [
      {
        src: assetUrl('products/39908-studio.png'),
        alt: { en: 'Stela V Monolith Floor Lamp studio view', ru: 'Торшер Stela V — студийный вид' },
        kind: 'studio',
        glowOrigin: { x: 50, y: 26, radius: 52 },
      },
      {
        src: assetUrl('products/39908-evening.jpg'),
        alt: { en: 'Stela V illuminated in evening light', ru: 'Торшер Stela V в вечернем освещении' },
        kind: 'evening',
        glowOrigin: { x: 50, y: 27, radius: 54 },
      },
    ],
    finishes: [
      {
        id: 'brushed-brass',
        name: { en: 'Brushed Brass & Slate', ru: 'Латунь и сланец' },
        swatchHex: '#BC9F6A',
        sku: 'LM-FL-908-BRS',
      },
      {
        id: 'matte-black',
        name: { en: 'Matte Obsidian', ru: 'Матовый обсидиан' },
        swatchHex: '#1D1C1A',
        sku: 'LM-FL-908-BLK',
      },
      {
        id: 'travertine',
        name: { en: 'Warm Stone', ru: 'Тёплый камень' },
        swatchHex: '#CFC5B6',
        sku: 'LM-FL-908-TRV',
      },
    ],
    specs: {
      dimensions: {
        en: 'Height 142 cm · Footprint 16 × 16 cm · Weighted steel plinth 24 cm',
        ru: 'Высота 142 см · Основание 16 × 16 см · Утяжелённый постамент 24 см',
      },
      materialsAndCare: {
        en: 'Anodized brushed brass & slate aluminum extrusions, five frosted polycarbonate-opal optical tips, touch step-dimmer.',
        ru: 'Анодированный алюминий оттенков латуни и сланца, пять матовых опаловых вершин, сенсорный диммер.',
      },
      shipping: {
        en: 'Complimentary EU shipping included. Dispatched within 3–5 business days.',
        ru: 'Бесплатная доставка по ЕС включена. Отправка за 3–5 рабочих дней.',
      },
      lightSource: {
        en: '5 × Integrated LED · 18W total · 1550 lm · Smooth 3-step dimming',
        ru: '5 × встроенных LED · 18 Вт · 1550 лм · Плавное 3-ступенчатое диммирование',
      },
      weight: '5.3 kg',
    },
  },
  {
    id: 'linea-bar-sconce',
    slug: 'linea-bar-sconce',
    name: { en: 'Linea Brass-Joint Sconce', ru: 'Настенное бра Linea' },
    subtitle: {
      en: 'Architectural Linear Opal Bar & Brushed Brass Hinge',
      ru: 'Линейный опаловый профиль и шарнир из латуни',
    },
    description: {
      en: 'An ultra-slim architectural horizon of shadowless light anchored by a machined brushed-brass pivot joint. Ideal above mirrors, plaster corridors, or bedside reading walls.',
      ru: 'Ультратонкая архитектурная линия мягкого света с точёным латунным шарниром в центре. Идеальна над зеркалом, вдоль оштукатуренных стен и в спальне.',
    },
    category: 'wall-sconces',
    materials: ['Brass', 'Opal Glass'],
    priceEur: 275,
    featuredRank: 8,
    cardImage: assetUrl('products/900475-studio.png'),
    cardImageKind: 'studio',
    images: [
      {
        src: assetUrl('products/900475-studio.png'),
        alt: { en: 'Linea Linear Wall Sconce studio cutout', ru: 'Бра Linea — студийный вид' },
        kind: 'studio',
        glowOrigin: { x: 50, y: 50, radius: 58 },
      },
      {
        src: assetUrl('products/900475-interior.jpg'),
        alt: { en: 'Linea Wall Sconce mounted above minimalist mirror', ru: 'Бра Linea над минималистичным зеркалом' },
        kind: 'interior',
        glowOrigin: { x: 53, y: 17, radius: 52 },
      },
    ],
    finishes: [
      {
        id: 'matte-black',
        name: { en: 'Matte Black & Brass', ru: 'Чёрный и латунь' },
        swatchHex: '#232220',
        sku: 'LM-WS-475-BLK',
      },
      {
        id: 'brushed-brass',
        name: { en: 'Full Brushed Brass', ru: 'Шлифованная латунь' },
        swatchHex: '#C5A56B',
        sku: 'LM-WS-475-BRS',
      },
      {
        id: 'travertine',
        name: { en: 'Travertine Backplate', ru: 'Травертин' },
        swatchHex: '#D4CAB9',
        sku: 'LM-WS-475-TRV',
      },
    ],
    specs: {
      dimensions: {
        en: 'Width 62 cm · Depth 7.5 cm · Height 4.5 cm · IP44 damp-rated',
        ru: 'Ширина 62 см · Глубина 7,5 см · Высота 4,5 см · Защита IP44 для ванных',
      },
      materialsAndCare: {
        en: 'Extruded matte aluminum bar, solid brass swivel joint, satin opal acrylic optical diffuser. IP44 moisture resistant.',
        ru: 'Экструдированный алюминий, массивный латунный шарнир, матовый опаловый рассеиватель. Влагозащита IP44.',
      },
      shipping: {
        en: 'Ships within 3–5 business days with concealed Scandinavian wall bracket.',
        ru: 'Отправка за 3–5 рабочих дней со скрытым настенным креплением.',
      },
      lightSource: {
        en: 'Integrated Linear LED · 12W · 1150 lm · CRI >94 · 2700K–4000K',
        ru: 'Линейный LED · 12 Вт · 1150 лм · CRI >94 · 2700K–4000K',
      },
      weight: '1.3 kg',
    },
  },
  {
    id: 'prisma-cage-pendant',
    slug: 'prisma-cage-pendant',
    name: { en: 'Prisma Faceted Pendant', ru: 'Подвес Prisma Brass' },
    subtitle: {
      en: 'Geometric Brushed Brass Wire Lattice',
      ru: 'Геометрический каркас из шлифованной латуни',
    },
    description: {
      en: 'Laser-joined brushed brass wire planes form a crystalline architectural lantern that casts delicate shadow geometry across raw plaster walls while keeping sightlines effortlessly open.',
      ru: 'Геометрические грани из тонкой брашированной латуни формируют воздушный фонарь, отбрасывающий мягкий графичный рисунок теней на стены и сохраняющий лёгкость пространства.',
    },
    category: 'pendant-lights',
    materials: ['Brass'],
    priceEur: 310,
    featuredRank: 9,
    cardImage: assetUrl('products/43695-studio.png'),
    cardImageKind: 'studio',
    images: [
      {
        src: assetUrl('products/43695-studio.png'),
        alt: { en: 'Prisma Brass Pendant studio view', ru: 'Подвес Prisma — студийный вид' },
        kind: 'studio',
        glowOrigin: { x: 50, y: 78, radius: 48 },
      },
      {
        src: assetUrl('products/43695-interior.jpg'),
        alt: { en: 'Prisma Pendant over architectural studio desk', ru: 'Подвес Prisma над рабочим столом' },
        kind: 'interior',
        glowOrigin: { x: 53, y: 21, radius: 44 },
      },
    ],
    finishes: [
      {
        id: 'brushed-brass',
        name: { en: 'Brushed Brass', ru: 'Шлифованная латунь' },
        swatchHex: '#CBA964',
        sku: 'LM-PL-695-BRS',
      },
      {
        id: 'matte-black',
        name: { en: 'Matte Black', ru: 'Матовый чёрный' },
        swatchHex: '#201F1E',
        sku: 'LM-PL-695-BLK',
      },
      {
        id: 'aged-bronze',
        name: { en: 'Aged Bronze', ru: 'Патинированная бронза' },
        swatchHex: '#705D47',
        sku: 'LM-PL-695-BRZ',
      },
    ],
    specs: {
      dimensions: {
        en: 'Shade Height 36 cm · Ø 32 cm · Suspension cable 140 cm · Brushed brass canopy',
        ru: 'Высота плафона 36 см · Ø 32 см · Кабель 140 см · Латунная потолочная чаша',
      },
      materialsAndCare: {
        en: 'Precision-brazed solid brass wire with satin matte finish, braided textile cord. Dust gently with a dry brush.',
        ru: 'Паяная латунная проволока с сатиновым покрытием, текстильный шнур. Протирать сухой мягкой щёткой.',
      },
      shipping: {
        en: 'Ships within 3–5 business days from Copenhagen. 30-day return window.',
        ru: 'Отправка за 3–5 рабочих дней из Копенгагена. Возврат в течение 30 дней.',
      },
      lightSource: {
        en: 'E27 Filament LED · 7W · 650 lm · Dimmable · Warm 2700K included',
        ru: 'Филаментная LED-лампа E27 · 7 Вт · 650 лм · Тёплый 2700K в комплекте',
      },
      weight: '1.8 kg',
    },
  },
  {
    id: 'nube-opal-sconce',
    slug: 'nube-opal-sconce',
    name: { en: 'Nube Architectural Sconce', ru: 'Светильник Nube Opal' },
    subtitle: {
      en: 'Soft-Cornered Frosted Opal Surface Luminaire',
      ru: 'Архитектурный светильник из матового опала',
    },
    description: {
      en: 'A serene 33 × 33 cm pillow of diffused luminous opal designed for flush wall or ceiling architecture. Disappears quietly into light plaster during the day and glows like frosted linen at dusk.',
      ru: 'Спокойный квадрат 33 × 33 см со смягчёнными углами для настенного или потолочного монтажа. Растворяется в светлой штукатурке днём и мягко светится вечером.',
    },
    category: 'wall-sconces',
    materials: ['Opal Glass', 'Ceramic'],
    priceEur: 245,
    featuredRank: 10,
    cardImage: assetUrl('products/900364-interior.jpg'),
    cardImageKind: 'interior',
    images: [
      {
        src: assetUrl('products/900364-interior.jpg'),
        alt: { en: 'Nube Opal Sconce installed in minimalist stone bathroom', ru: 'Светильник Nube в минималистичном интерьере' },
        kind: 'interior',
        glowOrigin: { x: 50, y: 22, radius: 52 },
      },
      {
        src: assetUrl('products/900364-studio.jpg'),
        alt: { en: 'Nube Opal Diffuser close-up', ru: 'Рассеиватель Nube — студийный вид' },
        kind: 'studio',
        glowOrigin: { x: 50, y: 50, radius: 56 },
      },
      {
        src: assetUrl('products/900364-dimensions.jpg'),
        alt: { en: 'Nube Technical Dimensions 33 x 33 x 6.8 cm', ru: 'Технические габариты Nube 33 × 33 × 6,8 см' },
        kind: 'dimensions',
        glowOrigin: { x: 50, y: 50, radius: 50 },
      },
    ],
    finishes: [
      {
        id: 'frosted-opal',
        name: { en: 'Frosted Opal', ru: 'Матовый опал' },
        swatchHex: '#F0EDE7',
        sku: 'LM-WS-364-OPL',
      },
      {
        id: 'travertine',
        name: { en: 'Warm Alabaster', ru: 'Тёплый алебастр' },
        swatchHex: '#E0D8C8',
        sku: 'LM-WS-364-ALB',
      },
      {
        id: 'ceramic-chalk',
        name: { en: 'Ceramic Chalk', ru: 'Керамический мел' },
        swatchHex: '#CFCBC3',
        sku: 'LM-WS-364-CHK',
      },
    ],
    specs: {
      dimensions: {
        en: '33 × 33 cm · Profile Depth 6.8 cm · Wall or Ceiling mountable · IP44',
        ru: '33 × 33 см · Толщина корпуса 6,8 см · Настенный или потолочный монтаж · IP44',
      },
      materialsAndCare: {
        en: 'Micro-textured frosted opal diffuser with matte ceramic-coated steel chassis. Wipe with soft damp cloth.',
        ru: 'Микротекстурированный опаловый рассеиватель и основание с матовым керамическим покрытием.',
      },
      shipping: {
        en: 'Ships within 3–5 business days. Twist-lock architectural backplate included.',
        ru: 'Отправка за 3–5 рабочих дней. Быстросъёмная монтажная пластина в комплекте.',
      },
      lightSource: {
        en: 'Integrated Tunable LED · 16W · 1900 lm · 2700K / 3000K / 4000K switchable',
        ru: 'Встроенный LED · 16 Вт · 1900 лм · Переключение 2700K / 3000K / 4000K',
      },
      weight: '1.6 kg',
    },
  },
  {
    id: 'triad-drum-floor',
    slug: 'triad-drum-floor',
    name: { en: 'Triad Tripod Floor Lamp', ru: 'Торшер Triad Tripod' },
    subtitle: {
      en: 'Crossed Slender Tripod & Brass-Lined Drum Shade',
      ru: 'Перекрещённый штатив и абажур с латунным внутренним слоем',
    },
    description: {
      en: 'Three slender crossed steel legs lift a poised matte-black drum whose warm gold-brass interior reflects an intimate honeyed glow into quiet living rooms.',
      ru: 'Три тонкие скрещённые опоры удерживают строгий матовый цилиндр, внутренний золотисто-латунный слой которого наполняет комнату глубоким медовым свечением.',
    },
    category: 'floor-lamps',
    materials: ['Ceramic', 'Brass'],
    priceEur: 460,
    featuredRank: 11,
    cardImage: assetUrl('products/95541-studio.png'),
    cardImageKind: 'studio',
    images: [
      {
        src: assetUrl('products/95541-studio.png'),
        alt: { en: 'Triad Tripod Floor Lamp studio view', ru: 'Торшер Triad — студийный вид' },
        kind: 'studio',
        glowOrigin: { x: 50, y: 21, radius: 52 },
      },
    ],
    finishes: [
      {
        id: 'matte-black',
        name: { en: 'Matte Black & Brass Foil', ru: 'Чёрный и латунная подкладка' },
        swatchHex: '#1E1D1C',
        sku: 'LM-FL-541-BLK',
      },
      {
        id: 'travertine',
        name: { en: 'Raw Linen & Brass', ru: 'Натуральный лён и латунь' },
        swatchHex: '#DDD4C5',
        sku: 'LM-FL-541-LIN',
      },
      {
        id: 'charcoal-clay',
        name: { en: 'Ceramic Clay Grey', ru: 'Керамический серый' },
        swatchHex: '#59554F',
        sku: 'LM-FL-541-CLY',
      },
    ],
    specs: {
      dimensions: {
        en: 'Height 154 cm · Shade Ø 42 cm · Stance Ø 48 cm · 2.5 m braided cable',
        ru: 'Высота 154 см · Абажур Ø 42 см · Размах опор Ø 48 см · Кабель 2,5 м',
      },
      materialsAndCare: {
        en: 'Matte ceramic-finished textile drum with brushed brass inner reflector, powder-coated steel tripod.',
        ru: 'Матовый плотный абажур с внутренним латунным отражателем, стальной штатив.',
      },
      shipping: {
        en: 'Complimentary EU shipping included. Flat-pack quick assembly in under 3 minutes.',
        ru: 'Бесплатная доставка по ЕС включена. Быстрая сборка за 3 минуты без инструментов.',
      },
      lightSource: {
        en: 'E27 LED · max 15W · Foot-switch cable included · 2700K recommended',
        ru: 'Цоколь E27 LED · до 15 Вт · Ножной выключатель на кабеле · Рекомендуется 2700K',
      },
      weight: '4.1 kg',
    },
  },
  {
    id: 'helio-ribbon-floor',
    slug: 'helio-ribbon-floor',
    name: { en: 'Helio Ribbon Floor Lamp', ru: 'Торшер Helio Ribbon' },
    subtitle: {
      en: 'Intertwined Matte Graphite & Continuous Opal Diffuser',
      ru: 'Скульптурная двойная лента с непрерывным опаловым светом',
    },
    description: {
      en: 'Two continuous architectural ribbons twist gracefully upward from a minimal plinth, concealing a seamless opal diffuser that bathes corners in calm 360-degree indirect light.',
      ru: 'Две плавные архитектурные ленты переплетаются над строгим основанием, скрывая непрерывный опаловый диффузор для мягкого кругового отражённого света.',
    },
    category: 'floor-lamps',
    materials: ['Opal Glass'],
    priceEur: 490,
    featuredRank: 12,
    cardImage: assetUrl('products/99319-studio.png'),
    cardImageKind: 'studio',
    images: [
      {
        src: assetUrl('products/99319-studio.png'),
        alt: { en: 'Helio Sculptural Ribbon Floor Lamp studio view', ru: 'Торшер Helio Ribbon — студийный вид' },
        kind: 'studio',
        glowOrigin: { x: 50, y: 46, radius: 56 },
      },
    ],
    finishes: [
      {
        id: 'matte-black',
        name: { en: 'Matte Black & Opal', ru: 'Матовый чёрный и опал' },
        swatchHex: '#1C1B1A',
        sku: 'LM-FL-319-BLK',
      },
      {
        id: 'brushed-brass',
        name: { en: 'Brushed Brass & Opal', ru: 'Шлифованная латунь и опал' },
        swatchHex: '#C2A36A',
        sku: 'LM-FL-319-BRS',
      },
      {
        id: 'travertine',
        name: { en: 'Warm Stone & Opal', ru: 'Тёплый камень и опал' },
        swatchHex: '#C9C0B3',
        sku: 'LM-FL-319-TRV',
      },
    ],
    specs: {
      dimensions: {
        en: 'Height 138 cm · Plinth 18 × 14 cm · Slim 1.8 cm ribbon profile',
        ru: 'Высота 138 см · Основание 18 × 14 см · Толщина профиля 1,8 см',
      },
      materialsAndCare: {
        en: 'Bent matte aluminum frame, continuous satin opal silicone optical diffuser, weighted steel base.',
        ru: 'Гнутый матовый алюминиевый профиль, непрерывный матовый опаловый диффузор, утяжелённая база.',
      },
      shipping: {
        en: 'Complimentary EU shipping included. Delivered ready to plug in.',
        ru: 'Бесплатная доставка по ЕС включена. Готов к подключению сразу из коробки.',
      },
      lightSource: {
        en: 'Integrated Ribbon LED · 22W · 2100 lm · Continuous touch dimmer',
        ru: 'Встроенный ленточный LED · 22 Вт · 2100 лм · Плавный сенсорный диммер',
      },
      weight: '3.6 kg',
    },
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}
