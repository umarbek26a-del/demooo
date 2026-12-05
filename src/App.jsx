import { useState, useEffect, useMemo, useCallback } from 'react';

// Ichki SVG ikonkalar (tashqi kutubxonalarga bog'liq bo'lmasdan ishlashi uchun)
function IconCake({ className = 'w-5 h-5' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8" />
      <path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1" />
      <path d="M2 21h20" />
      <path d="M7 8v3" />
      <path d="M12 8v3" />
      <path d="M17 8v3" />
      <path d="M7 4h.01" />
      <path d="M12 4h.01" />
      <path d="M17 4h.01" />
    </svg>
  );
}

function IconBag({ className = 'w-4 h-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

function IconPlus({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

function IconMinus({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

function IconTrash({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M10 11v6" />
      <path d="M14 11v6" />
      <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
    </svg>
  );
}

function IconX({ className = 'w-4 h-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function IconCheck({ className = 'w-4 h-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}

function IconSparkles({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3l1.9 5.8L20 10l-5.5 1.8L12 18l-2.5-6.2L4 10l6.1-1.2L12 3z" />
    </svg>
  );
}

function IconLogout({ className = 'w-4 h-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  );
}

function IconSun({ className = 'w-4 h-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}

function IconMoon({ className = 'w-4 h-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function IconGlobe({ className = 'w-4 h-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

function IconSearch({ className = 'w-4 h-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function IconTelegram({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}

// LocalStorage kalitlari va sozlamalar
const KEYS = {
  THEME: 'robeela_jsx_theme_v1',
  LANG: 'robeela_jsx_lang_v1',
  USER: 'robeela_jsx_user_v1',
  PRODUCTS: 'robeela_jsx_products_v1',
  CART: 'robeela_jsx_cart_v1',
  ORDERS: 'robeela_jsx_orders_v1'
};

const ADMIN_PHONE_DIGITS = '901777082';
const ADMIN_PASS = 'umar';
const BOT_URL = 'https://t.me/robela_laa_bot';
const FALLBACK_CAKE_IMG =
  'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85';

// Barcha 26 ta shirinlik uchun haqiqiy fotosuratlar
const DESSERT_PHOTOS = {
  uz1: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=900&q=85',
  uz2: 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=900&q=85',
  uz3: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=85',
  uz4: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85',
  uz5: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=900&q=85',
  uz6: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=85',
  uz7: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=900&q=85',
  uz8: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=900&q=85',
  uz9: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=85',
  uz10: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85',
  uz11: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=900&q=85',
  uz12: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85',
  tr1: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=900&q=85',
  tr2: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=900&q=85',
  tr3: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=900&q=85',
  tr4: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=85',
  tr5: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=900&q=85',
  tr6: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=85',
  tr7: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=900&q=85',
  cl1: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=85',
  cl2: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=900&q=85',
  cl3: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=85',
  cl4: 'https://images.unsplash.com/photo-1616541823729-00fe2aacd32c?auto=format&fit=crop&w=900&q=85',
  cl5: 'https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?auto=format&fit=crop&w=900&q=85',
  cl6: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85',
  cl7: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85'
};

// 26 ta tort va shirinliklar (12 O'zbek + 7 Turk + 7 Klassik)
const DEFAULT_PRODUCTS = [
  {
    id: 'uz1',
    name: { uz: 'Oltin Medovik', ru: 'Олтин Медовик', en: 'Golden Medovik' },
    category: 'uzbek',
    price: 165000,
    image: DESSERT_PHOTOS.uz1,
    desc: {
      uz: "Tog' asali, mayin qaymoqli krem va karamellangan asal uvoqlari bilan.",
      ru: 'Горный мёд, нежный сметанно-сливочный крем и карамельная медовая крошка.',
      en: 'Mountain honey sponge layers with velvety cream and caramelized honey crumbs.'
    }
  },
  {
    id: 'uz2',
    name: { uz: 'Chak-chak', ru: 'Чак-чак', en: 'Chak-chak' },
    category: 'uzbek',
    price: 85000,
    image: DESSERT_PHOTOS.uz2,
    desc: {
      uz: "Tabiiy asal sharbatiga botirilgan oltin xamir donachalari va yong'oq bezagi.",
      ru: 'Золотистые медовые кусочки теста, пропитанные натуральным мёдом с грецким орехом.',
      en: 'Crisp golden dough pearls glazed in pure wildflower honey and topped with walnuts.'
    }
  },
  {
    id: 'uz3',
    name: { uz: 'Samarqand Asal Torti', ru: 'Самаркандский Медовый Торт', en: 'Samarkand Honey Cake' },
    category: 'uzbek',
    price: 135000,
    image: DESSERT_PHOTOS.uz3,
    desc: {
      uz: "Samarqand an'anasi asosida yong'oq va shirin asal qatlamlari bilan tayyorlangan tort.",
      ru: 'Торт по самаркандским традициям с медовыми коржами и обжаренными орехами.',
      en: 'Traditional Samarkand-style honey layers enriched with roasted walnuts.'
    }
  },
  {
    id: 'uz4',
    name: { uz: "Buxoro Yong'oqli Tort", ru: 'Бухарский Ореховый Торт', en: 'Bukhara Walnut Cake' },
    category: 'uzbek',
    price: 140000,
    image: DESSERT_PHOTOS.uz4,
    desc: {
      uz: "Qovurilgan yong'oq, yumshoq biskvit va mayin karamel-qaymoq kremi.",
      ru: 'Обжаренный грецкий орех, мягкий бисквит и нежный карамельно-сливочный крем.',
      en: 'Toasted walnuts folded into soft sponge layers with caramel cream.'
    }
  },
  {
    id: 'uz5',
    name: { uz: 'Xorazm Qovunli Tort', ru: 'Хорезмский Дынный Торт', en: 'Khorezm Melon Cake' },
    category: 'uzbek',
    price: 150000,
    image: DESSERT_PHOTOS.uz5,
    desc: {
      uz: "Xushbo'y qovun notalari, yengil qaymoqli muss va nozik biskvit uyg'unligi.",
      ru: 'Ароматные ноты хорезмской дыни, воздушный сливочный мусс и нежный бисквит.',
      en: 'Fragrant Khorezm melon mousse layered over delicate vanilla sponge.'
    }
  },
  {
    id: 'uz6',
    name: { uz: 'Anor Mousse Torti', ru: 'Гранатовый Муссовый Торт', en: 'Pomegranate Mousse Cake' },
    category: 'uzbek',
    price: 125000,
    image: DESSERT_PHOTOS.uz6,
    desc: {
      uz: "Yorqin anor ta'mi, havo kabi yengil muss va rezavor bezagi bilan.",
      ru: 'Яркий вкус граната, воздушный мусс и декор из свежих ягод.',
      en: 'Ruby pomegranate mousse topped with jewel-like berries.'
    }
  },
  {
    id: 'uz7',
    name: { uz: 'Pistali Halva', ru: 'Фисташковая Халва', en: 'Pistachio Halva' },
    category: 'uzbek',
    price: 95000,
    image: DESSERT_PHOTOS.uz7,
    desc: {
      uz: "Maydalangan yashil pista va xushbo'y halva qatlamlari bilan nafis shirinlik.",
      ru: 'Изысканный восточный десерт с дроблёной зелёной фисташкой.',
      en: 'Delicate artisan halva crowned with crushed green pistachios.'
    }
  },
  {
    id: 'uz8',
    name: { uz: 'Parvarda', ru: 'Парварда', en: 'Parvarda' },
    category: 'uzbek',
    price: 45000,
    image: DESSERT_PHOTOS.uz8,
    desc: {
      uz: "Og'izda eriydigan an'anaviy sharqona parvarda bo'laklari.",
      ru: 'Тающие во рту традиционные восточные подушечки парварды.',
      en: 'Melt-in-your-mouth traditional Uzbek sugar-spun pillows.'
    }
  },
  {
    id: 'uz9',
    name: { uz: 'Nisholda', ru: 'Нишолда', en: 'Nisholda' },
    category: 'uzbek',
    price: 55000,
    image: DESSERT_PHOTOS.uz9,
    desc: {
      uz: "Yengil ko'pikli nisholda, maxsus ildiz damlamasi va xushbo'y ziravorlar.",
      ru: 'Воздушная взбитая нишолда с пряными нотами и нежной текстурой.',
      en: 'Cloud-light whipped Uzbek meringue dessert with aromatic spice notes.'
    }
  },
  {
    id: 'uz10',
    name: { uz: "Ipak Yo'li Torti", ru: 'Торт Шёлковый Путь', en: 'Silk Road Torte' },
    category: 'uzbek',
    price: 180000,
    image: DESSERT_PHOTOS.uz10,
    desc: {
      uz: "Robeela ustaxonasining ko'p qatlamli shokolad va yong'oqli maxsus torti.",
      ru: 'Фирменный многослойный торт ателье Robeela с шоколадом и орехами.',
      en: 'Robeela Atelier signature multi-layered torte with chocolate drip and roasted nuts.'
    }
  },
  {
    id: 'uz11',
    name: { uz: "Farg'ona Bodomli Tort", ru: 'Ферганский Миндальный Торт', en: 'Fergana Almond Cake' },
    category: 'uzbek',
    price: 145000,
    image: DESSERT_PHOTOS.uz11,
    desc: {
      uz: "Farg'ona bodomi, mayin krem va oltinrang qatlamlar bilan boyitilgan tort.",
      ru: 'Торт с ферганским миндалём, нежным кремом и золотистыми коржами.',
      en: 'Golden sponge layered with velvety cream and toasted Fergana almonds.'
    }
  },
  {
    id: 'uz12',
    name: { uz: 'Mayizli Qatlama', ru: 'Слоёная Катлама с Изюмом', en: 'Raisin Qatlama' },
    category: 'uzbek',
    price: 40000,
    image: DESSERT_PHOTOS.uz12,
    desc: {
      uz: 'Qatlam-qatlam pishirilgan xamir va shirin mayiz bilan tayyorlangan qatlama.',
      ru: 'Хрустящая слоёная выпечка с отборным сладким изюмом.',
      en: 'Crisp flaky layered pastry studded with sweet golden raisins.'
    }
  },
  {
    id: 'tr1',
    name: { uz: 'Antep Pistali Paxlava', ru: 'Пахлава с Фисташкой Антеп', en: 'Antep Pistachio Baklava' },
    category: 'turkish',
    price: 120000,
    image: DESSERT_PHOTOS.tr1,
    desc: {
      uz: '40 qavat yupqa qarsildoq xamir, saralangan pista va tabiiy asal siropi.',
      ru: '40 тончайших слоёв теста фило, отборная фисташка и медовый сироп.',
      en: '40 crisp filo layers filled with Antep pistachios and aromatic honey syrup.'
    }
  },
  {
    id: 'tr2',
    name: { uz: 'Karamelli Trileche', ru: 'Карамельный Трилече', en: 'Caramel Trileche' },
    category: 'turkish',
    price: 75000,
    image: DESSERT_PHOTOS.tr2,
    desc: {
      uz: "Uch xil sutga to'yintirilgan havo kabi yengil biskvit va ipak karamel.",
      ru: 'Воздушный бисквит, пропитанный тремя видами молока под шёлковой карамелью.',
      en: 'Three-milk soaked sponge topped with glossy salted caramel and fresh strawberry.'
    }
  },
  {
    id: 'tr3',
    name: { uz: 'Kunafa', ru: 'Кнафе', en: 'Kunafa' },
    category: 'turkish',
    price: 110000,
    image: DESSERT_PHOTOS.tr3,
    desc: {
      uz: "Oltinrang qovurilgan kadaif tolalari, cho'ziluvchan pishloq va pista bezagi.",
      ru: 'Золотистые нити кадаифа, тягучий сыр, ароматный сироп и фисташка.',
      en: 'Crisp golden kadaif pastry with melted cheese core, sweet syrup, and pistachio.'
    }
  },
  {
    id: 'tr4',
    name: { uz: 'Sutlach', ru: 'Сютлач', en: 'Sutlach' },
    category: 'turkish',
    price: 48000,
    image: DESSERT_PHOTOS.tr4,
    desc: {
      uz: "An'anaviy turk sutli deserti — mayin guruch, vanil va dolchin bilan.",
      ru: 'Традиционный турецкий молочный пудинг с ванилью и корицей.',
      en: 'Creamy Turkish baked rice pudding finished with fragrant cinnamon.'
    }
  },
  {
    id: 'tr5',
    name: { uz: 'Revani', ru: 'Ревани', en: 'Revani' },
    category: 'turkish',
    price: 52000,
    image: DESSERT_PHOTOS.tr5,
    desc: {
      uz: 'Sitrus iforli sharbatga botirilgan yumshoq mannik biskviti va pista.',
      ru: 'Нежный манник, пропитанный цитрусовым сиропом с фисташковой крошкой.',
      en: 'Citrus-syrup soaked golden semolina cake garnished with pistachios.'
    }
  },
  {
    id: 'tr6',
    name: { uz: 'Kazandibi', ru: 'Казандиби', en: 'Kazandibi' },
    category: 'turkish',
    price: 58000,
    image: DESSERT_PHOTOS.tr6,
    desc: {
      uz: 'Karamellangan pastki qatlamli va qaymoqli sutli klassik turk deserti.',
      ru: 'Классический турецкий молочный десерт с карамелизированной корочкой.',
      en: 'Silky Turkish milk pudding with a signature caramelized top crust.'
    }
  },
  {
    id: 'tr7',
    name: { uz: 'Lokum Assorti', ru: 'Рахат-Лукум Ассорти', en: 'Lokum Assortment' },
    category: 'turkish',
    price: 38000,
    image: DESSERT_PHOTOS.tr7,
    desc: {
      uz: "Atirgul, yalpiz, meva va yong'oqli rang-barang turk lazzati to'plami.",
      ru: 'Ассорти турецкого рахат-лукума с розой, мятой, фруктами и орехами.',
      en: 'Assorted Turkish delight cubes infused with rosewater, mint, fruit, and nuts.'
    }
  },
  {
    id: 'cl1',
    name: { uz: 'Malinali Cheesecake', ru: 'Малиновый Чизкейк', en: 'Raspberry Cheesecake' },
    category: 'classic',
    price: 95000,
    image: DESSERT_PHOTOS.cl1,
    desc: {
      uz: 'Kremli pishloqli asos, qumoqli korj va yangi malina sousi bilan.',
      ru: 'Нежный сливочный чизкейк на песочной основе со свежим малиновым соусом.',
      en: 'Velvety cream cheese filling on a crisp biscuit base with fresh raspberry glaze.'
    }
  },
  {
    id: 'cl2',
    name: { uz: 'Tiramisu', ru: 'Тирамису', en: 'Tiramisu' },
    category: 'classic',
    price: 80000,
    image: DESSERT_PHOTOS.cl2,
    desc: {
      uz: "Xushbo'y qahva, mascarpone kremi va kakao kukuni bilan italyancha klassika.",
      ru: 'Итальянская классика с эспрессо, сыром маскарпоне и какао.',
      en: 'Espresso-soaked savoiardi layered with mascarpone cream and cocoa dust.'
    }
  },
  {
    id: 'cl3',
    name: { uz: 'Napoleon', ru: 'Наполеон', en: 'Napoleon' },
    category: 'classic',
    price: 78000,
    image: DESSERT_PHOTOS.cl3,
    desc: {
      uz: 'Mayda qarsildoq qatlamlar va quyuq zavarnoy vanil kremi.',
      ru: 'Хрустящие слоёные коржи с нежным заварным ванильным кремом.',
      en: 'Flaky puff pastry layers filled with rich Madagascar vanilla custard.'
    }
  },
  {
    id: 'cl4',
    name: { uz: 'Red Velvet', ru: 'Красный Бархат', en: 'Red Velvet' },
    category: 'classic',
    price: 160000,
    image: DESSERT_PHOTOS.cl4,
    desc: {
      uz: 'Baxmal qizil biskvit, oq pishloqli krem va rezavor bezagi.',
      ru: 'Бархатный красный бисквит со сливочно-сырным кремом и ягодами.',
      en: 'Velvety crimson sponge layered with smooth cream cheese frosting.'
    }
  },
  {
    id: 'cl5',
    name: { uz: "Ekler to'plami", ru: 'Набор Эклеров', en: 'Eclair Collection' },
    category: 'classic',
    price: 60000,
    image: DESSERT_PHOTOS.cl5,
    desc: {
      uz: "Shokolad va vanil glazurli nozik zavarnoy eklerlar to'plami.",
      ru: 'Набор нежных заварных эклеров в шоколадной и ванильной глазури.',
      en: 'Choux pastry eclairs filled with vanilla custard and dipped in dark & white glaze.'
    }
  },
  {
    id: 'cl6',
    name: { uz: 'Praga Torti', ru: 'Торт Прага', en: 'Prague Chocolate Cake' },
    category: 'classic',
    price: 155000,
    image: DESSERT_PHOTOS.cl6,
    desc: {
      uz: "Kakaoli biskvit, o'rik jemli qatlam va boy shokolad kremi.",
      ru: 'Шоколадный бисквит, абрикосовая прослойка и насыщенный шоколадный крем.',
      en: 'Rich cocoa sponge layered with apricot glaze and dark chocolate buttercream.'
    }
  },
  {
    id: 'cl7',
    name: { uz: 'Sacher', ru: 'Захер', en: 'Sacher Torte' },
    category: 'classic',
    price: 150000,
    image: DESSERT_PHOTOS.cl7,
    desc: {
      uz: 'Vena uslubidagi quyuq shokoladli tort, yaltiroq shokolad glazuri bilan.',
      ru: 'Венский шоколадный торт под зеркальной шоколадной глазурью.',
      en: 'Viennese dark chocolate torte finished with a mirror-gloss chocolate glaze.'
    }
  }
];

const TRANSLATIONS = {
  UZ: {
    brandSub: 'Patisserie & Atelier',
    bot: 'BOT',
    cart: 'Savat',
    logout: 'Chiqish',
    roleAdmin: 'Admin',
    roleCustomer: 'Mijoz',
    guestName: 'Google Mijoz',
    pillBadge: 'ROBEELA PATISSERIE',
    welcomeTitle: 'Welcome back',
    welcomeSub: 'Log in to your account',
    googleBtn: 'Continue with Google',
    orDivider: 'OR',
    tabAdmin: 'ADMIN KIRISH',
    tabLogin: 'PROFILGA KIRISH',
    tabRegister: 'YANGI AKK OCHISH',
    nameLabel: 'ISMINGIZ',
    namePlaceholder: 'Ismingizni kiriting',
    phoneLabel: 'TELEFON RAQAM',
    phonePlaceholder: '+998 90 000 00 00',
    passLabel: 'PAROL',
    passPlaceholder: '••••••••',
    submitAdmin: 'ADMIN SIFATIDA KIRISH',
    submitLogin: 'PROFILGA KIRISH',
    submitRegister: "RO'YXATDAN O'TISH",
    heroBadge: 'ARTISANAL ATELIER',
    heroTitle: 'Har bir bo‘lagida nafislik va tabiiy ta’m',
    heroSubtitle: 'O‘zbek, turk va klassik qandolat an’analari asosida tayyorlangan premium tortlar va shirinliklar.',
    catAll: 'Barchasi',
    catUzbek: 'O‘zbek',
    catTurkish: 'Turk',
    catClassic: 'Klassik',
    searchPlaceholder: 'Shirinlik qidirish...',
    emptyCatalog: 'Mos shirinlik topilmadi.',
    addToCart: 'Savatga',
    addedToast: 'Savatga qo‘shildi',
    adminTitle: 'Admin paneli — Buyurtmalar va Katalog',
    adminSubtitle: 'Mijozlar buyurtmalarini boshqaring va yangi shirinliklar qo‘shing.',
    newName: 'Shirinlik nomi',
    newPrice: 'Narxi (UZS)',
    newImage: 'Rasm URL (ixtiyoriy)',
    newDesc: 'Qisqacha tavsif',
    addProductBtn: 'Qo‘shish',
    productAdded: 'Yangi shirinlik katalogga qo‘shildi!',
    ordersHeading: 'Kelgan buyurtmalar',
    noOrders: 'Hali buyurtmalar kelib tushmagan.',
    addressPrefix: 'Manzil:',
    cartTitle: 'Sizning savatingiz',
    cartEmpty: 'Savat hozircha bo‘sh.',
    cartTotal: 'Jami:',
    checkoutPhoneLabel: 'Telefon raqam',
    addressLabel: 'Yetkazib berish manzili',
    addressPlaceholder: 'Shahar, tuman, ko‘cha, uy...',
    checkoutBtn: 'Buyurtma berish',
    orderPlaced: 'Buyurtmangiz qabul qilindi va admin paneliga yuborildi!',
    errEmpty: 'Iltimos, barcha maydonlarni to‘ldiring.',
    errAdminCreds: 'Admin telefon raqami yoki parol noto‘g‘ri.'
  },
  RU: {
    brandSub: 'Кондитерское ателье',
    bot: 'BOT',
    cart: 'Корзина',
    logout: 'Выйти',
    roleAdmin: 'Админ',
    roleCustomer: 'Клиент',
    guestName: 'Клиент Google',
    pillBadge: 'ROBEELA PATISSERIE',
    welcomeTitle: 'Welcome back',
    welcomeSub: 'Log in to your account',
    googleBtn: 'Continue with Google',
    orDivider: 'OR',
    tabAdmin: 'ADMIN KIRISH',
    tabLogin: 'PROFILGA KIRISH',
    tabRegister: 'YANGI AKK OCHISH',
    nameLabel: 'ВАШЕ ИМЯ',
    namePlaceholder: 'Введите ваше имя',
    phoneLabel: 'НОМЕР ТЕЛЕФОНА',
    phonePlaceholder: '+998 90 000 00 00',
    passLabel: 'ПАРОЛЬ',
    passPlaceholder: '••••••••',
    submitAdmin: 'ВОЙТИ КАК АДМИН',
    submitLogin: 'ВОЙТИ В ПРОФИЛЬ',
    submitRegister: 'ЗАРЕГИСТРИРОВАТЬСЯ',
    heroBadge: 'АВТОРСКАЯ КОНДИТЕРСКАЯ',
    heroTitle: 'Изысканность и натуральный вкус в каждом кусочке',
    heroSubtitle: 'Премиальные торты и десерты по узбекским, турецким и классическим рецептам.',
    catAll: 'Все',
    catUzbek: 'Узбекские',
    catTurkish: 'Турецкие',
    catClassic: 'Классические',
    searchPlaceholder: 'Поиск десертов...',
    emptyCatalog: 'Подходящих десертов не найдено.',
    addToCart: 'В корзину',
    addedToast: 'Добавлено в корзину',
    adminTitle: 'Панель админа — Заказы и Каталог',
    adminSubtitle: 'Управляйте заказами клиентов и добавляйте новые позиции.',
    newName: 'Название десерта',
    newPrice: 'Цена (UZS)',
    newImage: 'Ссылка на фото (необязательно)',
    newDesc: 'Краткое описание',
    addProductBtn: 'Добавить',
    productAdded: 'Новый десерт добавлен в каталог!',
    ordersHeading: 'Поступившие заказы',
    noOrders: 'Заказов пока нет.',
    addressPrefix: 'Адрес:',
    cartTitle: 'Ваша корзина',
    cartEmpty: 'Корзина пока пуста.',
    cartTotal: 'Итого:',
    checkoutPhoneLabel: 'Номер телефона',
    addressLabel: 'Адрес доставки',
    addressPlaceholder: 'Город, район, улица, дом...',
    checkoutBtn: 'Оформить заказ',
    orderPlaced: 'Ваш заказ принят и отправлен в панель администратора!',
    errEmpty: 'Пожалуйста, заполните все поля.',
    errAdminCreds: 'Неверный номер телефона или пароль администратора.'
  },
  EN: {
    brandSub: 'Patisserie & Atelier',
    bot: 'BOT',
    cart: 'Cart',
    logout: 'Log out',
    roleAdmin: 'Admin',
    roleCustomer: 'Customer',
    guestName: 'Google Guest',
    pillBadge: 'ROBEELA PATISSERIE',
    welcomeTitle: 'Welcome back',
    welcomeSub: 'Log in to your account',
    googleBtn: 'Continue with Google',
    orDivider: 'OR',
    tabAdmin: 'ADMIN KIRISH',
    tabLogin: 'PROFILGA KIRISH',
    tabRegister: 'YANGI AKK OCHISH',
    nameLabel: 'YOUR NAME',
    namePlaceholder: 'Enter your name',
    phoneLabel: 'PHONE NUMBER',
    phonePlaceholder: '+998 90 000 00 00',
    passLabel: 'PASSWORD',
    passPlaceholder: '••••••••',
    submitAdmin: 'SIGN IN AS ADMIN',
    submitLogin: 'LOG IN TO PROFILE',
    submitRegister: 'CREATE ACCOUNT',
    heroBadge: 'ARTISANAL ATELIER',
    heroTitle: 'Elegance and natural flavor in every slice',
    heroSubtitle: 'Handcrafted luxury cakes and pastries inspired by Uzbek, Turkish, and classic traditions.',
    catAll: 'All',
    catUzbek: 'Uzbek',
    catTurkish: 'Turkish',
    catClassic: 'Classic',
    searchPlaceholder: 'Search desserts...',
    emptyCatalog: 'No matching desserts found.',
    addToCart: 'Add to cart',
    addedToast: 'Added to cart',
    adminTitle: 'Admin Panel — Orders & Catalog',
    adminSubtitle: 'Manage incoming customer orders and add new desserts.',
    newName: 'Dessert name',
    newPrice: 'Price (UZS)',
    newImage: 'Image URL (optional)',
    newDesc: 'Short description',
    addProductBtn: 'Add item',
    productAdded: 'New dessert added to catalog!',
    ordersHeading: 'Incoming Orders',
    noOrders: 'No orders received yet.',
    addressPrefix: 'Address:',
    cartTitle: 'Your Cart',
    cartEmpty: 'Your cart is currently empty.',
    cartTotal: 'Total:',
    checkoutPhoneLabel: 'Phone number',
    addressLabel: 'Delivery address',
    addressPlaceholder: 'City, district, street, building...',
    checkoutBtn: 'Place Order',
    orderPlaced: 'Your order has been placed and routed to the admin panel!',
    errEmpty: 'Please fill in all required fields.',
    errAdminCreds: 'Invalid admin phone number or password.'
  }
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage errors
  }
}

function normalizePhoneDigits(input) {
  const digits = String(input || '').replace(/\D/g, '');
  if (digits.startsWith('998') && digits.length === 12) {
    return digits.slice(3);
  }
  return digits;
}

function formatUZS(amount) {
  return `${Number(amount || 0).toLocaleString('ru-RU')} UZS`;
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(KEYS.THEME) || 'dark';
    } catch {
      return 'dark';
    }
  });

  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem(KEYS.LANG) || 'UZ';
    } catch {
      return 'UZ';
    }
  });

  const [user, setUser] = useState(() => readStorage(KEYS.USER, null));

  const [products, setProducts] = useState(() => {
    const saved = readStorage(KEYS.PRODUCTS, DEFAULT_PRODUCTS);
    return saved.map((item) => ({
      ...item,
      image:
        DESSERT_PHOTOS[item.id] ||
        (item.image && !String(item.image).startsWith('data:image/svg+xml')
          ? item.image
          : FALLBACK_CAKE_IMG)
    }));
  });

  const [cart, setCart] = useState(() => readStorage(KEYS.CART, []));
  const [orders, setOrders] = useState(() => readStorage(KEYS.ORDERS, []));

  // Kirish / ro'yxatdan o'tish holatlari
  const [authMode, setAuthMode] = useState('admin');
  const [authForm, setAuthForm] = useState({ name: '', phone: '', password: '' });
  const [authError, setAuthError] = useState('');

  // Katalog filtrlari va savatcha holatlari
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutPhone, setCheckoutPhone] = useState(() => (user && user.phone ? user.phone : ''));
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [checkoutMessage, setCheckoutMessage] = useState('');
  const [toast, setToast] = useState('');

  // Admin yangi shirinlik qo'shish formasi
  const [adminForm, setAdminForm] = useState({
    name: '',
    price: '',
    category: 'uzbek',
    image: '',
    desc: ''
  });

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.THEME, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.LANG, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    writeStorage(KEYS.USER, user);
  }, [user]);

  useEffect(() => {
    writeStorage(KEYS.PRODUCTS, products);
  }, [products]);

  useEffect(() => {
    writeStorage(KEYS.CART, cart);
  }, [cart]);

  useEffect(() => {
    writeStorage(KEYS.ORDERS, orders);
  }, [orders]);

  const t = (key) => {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.UZ;
    return dict[key] || TRANSLATIONS.UZ[key] || key;
  };

  const getLocalized = useCallback(
    (field, fallback = '') => {
      if (!field) return fallback;
      if (typeof field === 'string') return field;
      const code = lang.toLowerCase();
      return field[code] || field.uz || field.en || field.ru || fallback;
    },
    [lang]
  );

  const getCategoryLabel = (cat) => {
    if (cat === 'uzbek') return t('catUzbek');
    if (cat === 'turkish') return t('catTurkish');
    if (cat === 'classic') return t('catClassic');
    return t('catAll');
  };

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? '' : prev));
    }, 2600);
  };

  const isLight = theme === 'light';
  const isLoggedIn = Boolean(user);
  const isAdmin = Boolean(user && user.role === 'admin');

  const cartCount = useMemo(() => cart.reduce((acc, item) => acc + item.qty, 0), [cart]);

  const detailedCart = useMemo(() => {
    return cart
      .map((entry) => {
        const prod = products.find((p) => p.id === entry.id);
        if (!prod) return null;
        return {
          ...prod,
          localizedName: getLocalized(prod.name, ''),
          qty: entry.qty,
          subtotal: prod.price * entry.qty
        };
      })
      .filter(Boolean);
  }, [cart, products, getLocalized]);

  const cartTotal = useMemo(
    () => detailedCart.reduce((acc, item) => acc + item.subtotal, 0),
    [detailedCart]
  );

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((item) => {
      const title = getLocalized(item.name, '').toLowerCase();
      const desc = getLocalized(item.desc, '').toLowerCase();
      const catMatch = category === 'all' || item.category === category;
      const textMatch = !q || title.includes(q) || desc.includes(q);
      return catMatch && textMatch;
    });
  }, [products, category, search, getLocalized]);

  const handleGoogleSignIn = () => {
    const nextUser = {
      role: 'customer',
      name: t('guestName'),
      phone: ''
    };
    setUser(nextUser);
    setAuthError('');
    setCheckoutPhone('');
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    const cleanName = authForm.name.trim();
    const cleanPhone = authForm.phone.trim();
    const cleanPass = authForm.password;

    if (!cleanPhone || !cleanPass) {
      setAuthError(t('errEmpty'));
      return;
    }

    if (authMode === 'register' && !cleanName) {
      setAuthError(t('errEmpty'));
      return;
    }

    if (authMode === 'admin') {
      const normalized = normalizePhoneDigits(cleanPhone);
      const validPhone = normalized === ADMIN_PHONE_DIGITS || cleanPhone === ADMIN_PHONE_DIGITS;
      if (!validPhone || cleanPass.trim() !== ADMIN_PASS) {
        setAuthError(t('errAdminCreds'));
        return;
      }
      setUser({
        role: 'admin',
        name: 'Umar',
        phone: cleanPhone
      });
    } else {
      setUser({
        role: 'customer',
        name: authMode === 'register' ? cleanName : t('roleCustomer'),
        phone: cleanPhone
      });
    }

    setCheckoutPhone(cleanPhone);
    setAuthForm({ name: '', phone: '', password: '' });
    setAuthError('');
  };

  const handleLogout = () => {
    setUser(null);
    setCartOpen(false);
    setCheckoutMessage('');
  };

  const handleAddToCart = (id) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === id);
      if (exists) {
        return prev.map((item) => (item.id === id ? { ...item, qty: item.qty + 1 } : item));
      }
      return [...prev, { id, qty: 1 }];
    });
    setCheckoutMessage('');
    const target = products.find((p) => p.id === id);
    notify(`${t('addedToast')}: ${target ? getLocalized(target.name, '') : ''}`);
  };

  const handleChangeQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    const phone = checkoutPhone.trim() || (user && user.phone) || '';
    const address = deliveryAddress.trim();
    if (!phone || !address || detailedCart.length === 0) return;

    const newOrder = {
      id: String(Math.floor(1000 + Math.random() * 9000)),
      customerName: user ? user.name : t('roleCustomer'),
      phone,
      items: detailedCart.map((item) => ({
        id: item.id,
        name: item.localizedName,
        qty: item.qty,
        price: item.price,
        subtotal: item.subtotal,
        image: item.image || FALLBACK_CAKE_IMG
      })),
      address,
      total: cartTotal,
      status: 'Yangi',
      createdAt: new Date().toLocaleString([], {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setDeliveryAddress('');
    setCheckoutMessage(t('orderPlaced'));
  };

  const handleOrderStatusChange = (orderId, nextStatus) => {
    setOrders((prev) =>
      prev.map((ord) => (ord.id === orderId ? { ...ord, status: nextStatus } : ord))
    );
  };

  const handleDeleteOrder = (orderId) => {
    setOrders((prev) => prev.filter((ord) => ord.id !== orderId));
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    const name = adminForm.name.trim();
    const price = Number(adminForm.price);
    const desc = adminForm.desc.trim();
    const image = adminForm.image.trim() || FALLBACK_CAKE_IMG;
    if (!name || !price || !desc) return;

    const created = {
      id: `p_${Date.now()}`,
      name: { uz: name, ru: name, en: name },
      price,
      category: adminForm.category,
      image,
      desc: { uz: desc, ru: desc, en: desc }
    };

    setProducts((prev) => [created, ...prev]);
    setAdminForm({ name: '', price: '', category: 'uzbek', image: '', desc: '' });
    notify(t('productAdded'));
  };

  const surfaceClass = isLight
    ? 'bg-white border-amber-800/20 text-[#1f1712]'
    : 'bg-[#15100d] border-amber-400/20 text-[#f7f3ee]';

  const elevatedClass = isLight
    ? 'bg-[#f3ebe0] border-amber-800/20 text-[#1f1712]'
    : 'bg-[#1c1511] border-amber-400/20 text-[#f7f3ee]';

  const inputClass = isLight
    ? 'bg-[#fbf8f4] border-amber-800/25 text-[#1f1712] placeholder:text-[#7c6d60] focus:border-[#b88328] focus:outline-none'
    : 'bg-[#100c0a] border-amber-400/20 text-[#f7f3ee] placeholder:text-[#8f8276] focus:border-[#e0b15a] focus:outline-none';

  const goldTextClass = isLight ? 'text-[#b88328]' : 'text-[#e0b15a]';
  const goldBgClass = isLight ? 'bg-[#b88328] text-white' : 'bg-[#e0b15a] text-[#140f0a]';

  const submitLabel =
    authMode === 'admin'
      ? t('submitAdmin')
      : authMode === 'register'
      ? t('submitRegister')
      : t('submitLogin');

  return (
    <div
      className={`min-h-screen flex flex-col transition-colors duration-200 ${
        isLight ? 'bg-[#f7f2eb] text-[#1f1712]' : 'bg-[#0b0908] text-[#f7f3ee]'
      }`}
    >
      {/* Yuqori panel */}
      <header
        className={`w-full px-4 sm:px-8 py-4 border-b backdrop-blur-md sticky top-0 z-30 ${
          isLight
            ? 'bg-[#f7f2eb]/90 border-amber-800/20'
            : 'bg-[#0b0908]/90 border-amber-400/20'
        }`}
      >
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <a href="#top" className="flex items-center gap-3 group focus:outline-none">
            <span
              className={`w-9 h-9 rounded-xl ${goldBgClass} flex items-center justify-center shadow-md transition-transform group-hover:scale-105`}
            >
              <IconCake className="w-5 h-5" />
            </span>
            <div className="flex flex-col">
              <span className={`font-serif italic font-bold text-2xl leading-none tracking-wide ${goldTextClass}`}>
                Robeela
              </span>
              <span className="text-[10px] uppercase tracking-[0.22em] opacity-70 mt-0.5 hidden sm:inline">
                {t('brandSub')}
              </span>
            </div>
          </a>

          {isLoggedIn && (
            <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
              <span
                className={`border px-3 py-1.5 rounded-xl text-xs font-bold hidden md:inline-flex items-center gap-1.5 ${elevatedClass} ${goldTextClass}`}
              >
                <span>{isAdmin ? t('roleAdmin') : t('roleCustomer')}:</span>
                <span>{user.name}</span>
              </span>

              <a
                href={BOT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-extrabold tracking-wider uppercase shadow-sm transition flex items-center gap-1.5"
              >
                <IconTelegram className="w-3.5 h-3.5" />
                <span>{t('bot')}</span>
              </a>

              <div className={`border rounded-xl p-1 flex items-center gap-0.5 ${elevatedClass}`}>
                {['UZ', 'RU', 'EN'].map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                      lang === code ? `${goldBgClass} shadow-sm` : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
                aria-label="Toggle theme"
                className={`border p-2 rounded-xl hover:opacity-85 transition cursor-pointer ${elevatedClass} ${goldTextClass}`}
              >
                {isLight ? <IconMoon className="w-4 h-4" /> : <IconSun className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={() => {
                  if (!checkoutPhone && user && user.phone) {
                    setCheckoutPhone(user.phone);
                  }
                  setCartOpen(true);
                }}
                className={`border px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 hover:border-amber-400 transition cursor-pointer ${elevatedClass}`}
              >
                <IconBag className={`w-4 h-4 ${goldTextClass}`} />
                <span>{t('cart')}</span>
                <span className={`px-1.5 py-0.5 rounded-md text-[11px] font-extrabold ${goldBgClass}`}>
                  {cartCount}
                </span>
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="px-3.5 py-2 rounded-xl border border-rose-500/35 text-rose-400 hover:bg-rose-500/10 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
              >
                <IconLogout className="w-3.5 h-3.5" />
                <span>{t('logout')}</span>
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Kirish sahifasi */}
      {!isLoggedIn ? (
        <main className="flex-1 flex flex-col items-center justify-center px-4 py-10">
          <div className={`w-full max-w-[500px] border rounded-3xl p-7 sm:p-10 shadow-2xl ${surfaceClass}`}>
            <div className="flex justify-center mb-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-amber-400/30 bg-amber-500/10">
                <IconSparkles className={`w-3.5 h-3.5 ${goldTextClass}`} />
                <span className={`text-[11px] font-extrabold tracking-[0.16em] uppercase ${goldTextClass}`}>
                  {t('pillBadge')}
                </span>
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-center tracking-tight">
              {t('welcomeTitle')}
            </h1>
            <p className="text-sm opacity-75 text-center mt-1.5 mb-6">{t('welcomeSub')}</p>

            <button
              type="button"
              onClick={handleGoogleSignIn}
              className="w-full py-3.5 px-4 rounded-2xl bg-white hover:bg-stone-100 text-stone-900 font-bold text-sm flex items-center justify-center gap-3 shadow-md transition cursor-pointer"
            >
              <IconGlobe className="w-4 h-4 text-rose-600" />
              <span>{t('googleBtn')}</span>
            </button>

            <div className="flex items-center gap-3 my-6">
              <div className="h-px flex-1 bg-amber-400/20" />
              <span className="text-[11px] font-bold tracking-widest opacity-60 uppercase">
                {t('orDivider')}
              </span>
              <div className="h-px flex-1 bg-amber-400/20" />
            </div>

            <div className={`border p-1.5 rounded-2xl grid grid-cols-3 gap-1 mb-6 ${elevatedClass}`}>
              {[
                { id: 'admin', label: t('tabAdmin') },
                { id: 'login', label: t('tabLogin') },
                { id: 'register', label: t('tabRegister') }
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setAuthMode(tab.id);
                    setAuthError('');
                  }}
                  className={`py-2.5 px-2 rounded-xl text-[10px] sm:text-[11px] font-extrabold tracking-wider uppercase transition cursor-pointer ${
                    authMode === tab.id ? `${goldBgClass} shadow-sm` : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {authMode === 'register' && (
                <div>
                  <label className="block text-[11px] font-bold tracking-wider uppercase opacity-75 mb-1.5">
                    {t('nameLabel')}
                  </label>
                  <input
                    type="text"
                    value={authForm.name}
                    onChange={(e) => setAuthForm((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder={t('namePlaceholder')}
                    className={`border w-full px-4 py-3 rounded-xl text-sm ${inputClass}`}
                  />
                </div>
              )}

              <div>
                <label className="block text-[11px] font-bold tracking-wider uppercase opacity-75 mb-1.5">
                  {t('phoneLabel')}
                </label>
                <input
                  type="tel"
                  value={authForm.phone}
                  onChange={(e) => setAuthForm((prev) => ({ ...prev, phone: e.target.value }))}
                  placeholder={t('phonePlaceholder')}
                  className={`border w-full px-4 py-3 rounded-xl text-sm ${inputClass}`}
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold tracking-wider uppercase opacity-75 mb-1.5">
                  {t('passLabel')}
                </label>
                <input
                  type="password"
                  value={authForm.password}
                  onChange={(e) => setAuthForm((prev) => ({ ...prev, password: e.target.value }))}
                  placeholder={t('passPlaceholder')}
                  className={`border w-full px-4 py-3 rounded-xl text-sm ${inputClass}`}
                />
              </div>

              {authError && (
                <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/35 text-rose-300 text-xs font-semibold">
                  {authError}
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-rose-600 via-amber-600 to-amber-500 hover:opacity-95 text-white text-xs sm:text-sm font-extrabold tracking-widest uppercase shadow-lg transition mt-2 cursor-pointer"
              >
                {submitLabel}
              </button>
            </form>
          </div>
        </main>
      ) : (
        /* Asosiy katalog va admin panel */
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-8 space-y-8">
          <section className={`border rounded-3xl p-6 sm:p-10 relative overflow-hidden ${surfaceClass}`}>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
              <div className="max-w-2xl space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/30">
                  <span className={`w-2 h-2 rounded-full ${goldBgClass}`} />
                  <span className={`text-[11px] font-extrabold tracking-[0.18em] uppercase ${goldTextClass}`}>
                    {t('heroBadge')}
                  </span>
                </div>
                <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                  {t('heroTitle')}
                </h1>
                <p className="text-sm sm:text-base opacity-75 leading-relaxed">{t('heroSubtitle')}</p>
              </div>

              <div className={`border rounded-2xl px-4 py-3 shrink-0 self-start md:self-center ${elevatedClass}`}>
                <div className="text-[11px] uppercase tracking-wider opacity-70 font-bold">
                  {isAdmin ? t('roleAdmin') : t('roleCustomer')}
                </div>
                <div className={`text-sm font-extrabold mt-0.5 ${goldTextClass}`}>{user.name}</div>
                {user.phone && <div className="text-xs opacity-70 mt-0.5">{user.phone}</div>}
              </div>
            </div>
          </section>

          <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2 flex-wrap">
              {[
                { id: 'all', label: t('catAll') },
                { id: 'uzbek', label: t('catUzbek') },
                { id: 'turkish', label: t('catTurkish') },
                { id: 'classic', label: t('catClassic') }
              ].map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold tracking-wide transition cursor-pointer ${
                    category === cat.id
                      ? `${goldBgClass} shadow-sm`
                      : `border opacity-80 hover:opacity-100 ${surfaceClass}`
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-72">
              <IconSearch className="w-4 h-4 opacity-60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t('searchPlaceholder')}
                className={`border w-full pl-10 pr-4 py-2.5 rounded-xl text-sm ${inputClass}`}
              />
            </div>
          </section>

          {filteredProducts.length === 0 ? (
            <div className={`border rounded-3xl p-10 text-center text-sm opacity-75 ${surfaceClass}`}>
              {t('emptyCatalog')}
            </div>
          ) : (
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((item) => {
                const title = getLocalized(item.name, '');
                const desc = getLocalized(item.desc, '');
                return (
                  <article
                    key={item.id}
                    className={`border rounded-3xl overflow-hidden flex flex-col justify-between hover:border-amber-400/50 group ${surfaceClass}`}
                  >
                    <div>
                      <div className="relative h-52 w-full overflow-hidden bg-stone-900">
                        <img
                          src={item.image || FALLBACK_CAKE_IMG}
                          alt={title}
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = FALLBACK_CAKE_IMG;
                          }}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                        <span
                          className={`absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-black/65 backdrop-blur-md border border-amber-400/30 ${goldTextClass}`}
                        >
                          {getCategoryLabel(item.category)}
                        </span>
                      </div>

                      <div className="p-6 pb-4 space-y-2">
                        <h2 className="text-lg font-extrabold tracking-tight">{title}</h2>
                        <p className="text-xs sm:text-sm opacity-75 leading-relaxed">{desc}</p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-4 border-t border-amber-400/20 flex items-center justify-between gap-3">
                      <span className={`text-base font-extrabold ${goldTextClass}`}>
                        {formatUZS(item.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleAddToCart(item.id)}
                        className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 via-amber-600 to-amber-500 hover:opacity-95 text-white text-xs font-extrabold uppercase tracking-wider shadow-sm transition cursor-pointer"
                      >
                        + {t('addToCart')}
                      </button>
                    </div>
                  </article>
                );
              })}
            </section>
          )}

          {/* Admin paneli */}
          {isAdmin && (
            <section className={`border rounded-3xl p-6 sm:p-8 space-y-6 border-amber-400/40 ${surfaceClass}`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-amber-400/20">
                <div>
                  <h2 className={`text-xl font-extrabold ${goldTextClass}`}>{t('adminTitle')}</h2>
                  <p className="text-xs opacity-75 mt-0.5">{t('adminSubtitle')}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-extrabold self-start sm:self-center ${goldBgClass}`}>
                  ADMIN MODE
                </span>
              </div>

              <form onSubmit={handleAddProduct} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
                <input
                  type="text"
                  required
                  value={adminForm.name}
                  onChange={(e) => setAdminForm((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder={t('newName')}
                  className={`border px-3.5 py-2.5 rounded-xl text-sm ${inputClass}`}
                />
                <input
                  type="number"
                  required
                  min="1000"
                  step="500"
                  value={adminForm.price}
                  onChange={(e) => setAdminForm((prev) => ({ ...prev, price: e.target.value }))}
                  placeholder={t('newPrice')}
                  className={`border px-3.5 py-2.5 rounded-xl text-sm ${inputClass}`}
                />
                <select
                  value={adminForm.category}
                  onChange={(e) => setAdminForm((prev) => ({ ...prev, category: e.target.value }))}
                  className={`border px-3.5 py-2.5 rounded-xl text-sm ${inputClass}`}
                >
                  <option value="uzbek">{t('catUzbek')}</option>
                  <option value="turkish">{t('catTurkish')}</option>
                  <option value="classic">{t('catClassic')}</option>
                </select>
                <input
                  type="url"
                  value={adminForm.image}
                  onChange={(e) => setAdminForm((prev) => ({ ...prev, image: e.target.value }))}
                  placeholder={t('newImage')}
                  className={`border px-3.5 py-2.5 rounded-xl text-sm ${inputClass}`}
                />
                <input
                  type="text"
                  required
                  value={adminForm.desc}
                  onChange={(e) => setAdminForm((prev) => ({ ...prev, desc: e.target.value }))}
                  placeholder={t('newDesc')}
                  className={`border px-3.5 py-2.5 rounded-xl text-sm ${inputClass}`}
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 via-amber-600 to-amber-500 text-white text-xs font-extrabold uppercase tracking-wider cursor-pointer"
                >
                  {t('addProductBtn')}
                </button>
              </form>

              <div className="space-y-3 pt-2">
                <h3 className="text-sm font-extrabold uppercase tracking-wider opacity-75">
                  {t('ordersHeading')} ({orders.length})
                </h3>

                {orders.length === 0 ? (
                  <div className={`border rounded-2xl p-5 text-xs opacity-75 text-center ${elevatedClass}`}>
                    {t('noOrders')}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {orders.map((ord) => (
                      <div key={ord.id} className={`border rounded-2xl p-4 space-y-3 ${elevatedClass}`}>
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className={`text-xs font-extrabold ${goldTextClass}`}>#{ord.id}</span>
                              <span className="text-sm font-bold">{ord.customerName}</span>
                              {ord.phone && <span className="text-xs opacity-70">• {ord.phone}</span>}
                              {ord.createdAt && <span className="text-[11px] opacity-70">• {ord.createdAt}</span>}
                            </div>
                            <p className="text-xs font-medium">
                              {t('addressPrefix')} {ord.address}
                            </p>
                          </div>

                          <div className="flex items-center gap-2 flex-wrap">
                            <select
                              value={ord.status || 'Yangi'}
                              onChange={(e) => handleOrderStatusChange(ord.id, e.target.value)}
                              className={`border px-3 py-1.5 rounded-xl text-xs font-bold ${inputClass} ${goldTextClass}`}
                            >
                              {['Yangi', 'Tayyorlanmoqda', 'Yetkazildi'].map((st) => (
                                <option key={st} value={st}>
                                  {st}
                                </option>
                              ))}
                            </select>
                            <button
                              type="button"
                              onClick={() => handleDeleteOrder(ord.id)}
                              aria-label="Delete order"
                              className="px-2.5 py-1.5 rounded-xl border border-rose-500/35 text-rose-400 hover:bg-rose-500/10 text-xs font-extrabold transition cursor-pointer"
                            >
                              <IconTrash className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {Array.isArray(ord.items) && ord.items.length > 0 && (
                          <div className="flex flex-wrap gap-2.5 pt-1">
                            {ord.items.map((cake, idx) => (
                              <div
                                key={`${ord.id}_${cake.id || idx}`}
                                className={`border rounded-xl p-2 flex items-center gap-2.5 ${surfaceClass}`}
                              >
                                <img
                                  src={cake.image || FALLBACK_CAKE_IMG}
                                  alt={cake.name}
                                  onError={(e) => {
                                    e.currentTarget.onerror = null;
                                    e.currentTarget.src = FALLBACK_CAKE_IMG;
                                  }}
                                  className="w-11 h-11 rounded-lg object-cover shrink-0 border border-amber-400/20"
                                />
                                <div>
                                  <div className="text-xs font-bold">
                                    {cake.name} × {Number(cake.qty || 1)}
                                  </div>
                                  <div className={`text-[11px] font-extrabold ${goldTextClass}`}>
                                    {formatUZS(cake.subtotal)}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="flex items-center justify-end pt-2 border-t border-amber-400/20 text-sm font-extrabold">
                          <span className="opacity-70 mr-2">{t('cartTotal')}</span>
                          <span className={goldTextClass}>{formatUZS(ord.total)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          )}
        </main>
      )}

      {/* Savatcha oynasi */}
      {cartOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setCartOpen(false);
          }}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex justify-end"
        >
          <aside className={`w-full max-w-md h-full border-l p-6 flex flex-col justify-between overflow-y-auto ${surfaceClass}`}>
            <div className="space-y-5">
              <div className="flex items-center justify-between pb-4 border-b border-amber-400/20">
                <h2 className={`text-lg font-extrabold ${goldTextClass}`}>{t('cartTitle')}</h2>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  className={`border p-2 rounded-xl opacity-80 hover:opacity-100 cursor-pointer ${elevatedClass}`}
                >
                  <IconX className="w-4 h-4" />
                </button>
              </div>

              {checkoutMessage && (
                <div className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-xs font-semibold flex items-center gap-2">
                  <IconCheck className="w-4 h-4 shrink-0" />
                  <span>{checkoutMessage}</span>
                </div>
              )}

              {detailedCart.length === 0 ? (
                <div className="py-12 text-center text-sm opacity-70">{t('cartEmpty')}</div>
              ) : (
                <div className="space-y-3">
                  {detailedCart.map((item) => (
                    <div key={item.id} className={`border rounded-2xl p-3 flex items-center justify-between gap-3 ${elevatedClass}`}>
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={item.image || FALLBACK_CAKE_IMG}
                          alt={item.localizedName}
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = FALLBACK_CAKE_IMG;
                          }}
                          className="w-12 h-12 rounded-xl object-cover shrink-0 border border-amber-400/20"
                        />
                        <div className="min-w-0">
                          <div className="text-sm font-bold truncate">{item.localizedName}</div>
                          <div className={`text-xs font-extrabold mt-0.5 ${goldTextClass}`}>
                            {formatUZS(item.subtotal)}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleChangeQty(item.id, -1)}
                          className={`w-7 h-7 rounded-lg border flex items-center justify-center hover:border-amber-400 cursor-pointer ${surfaceClass}`}
                        >
                          <IconMinus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-extrabold w-5 text-center">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => handleChangeQty(item.id, 1)}
                          className={`w-7 h-7 rounded-lg border flex items-center justify-center hover:border-amber-400 cursor-pointer ${surfaceClass}`}
                        >
                          <IconPlus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {detailedCart.length > 0 && (
              <form onSubmit={handleCheckoutSubmit} className="pt-5 mt-5 border-t border-amber-400/20 space-y-3.5">
                <div className="flex items-center justify-between text-base font-extrabold">
                  <span>{t('cartTotal')}</span>
                  <span className={goldTextClass}>{formatUZS(cartTotal)}</span>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider opacity-75 mb-1">
                    {t('checkoutPhoneLabel')}
                  </label>
                  <input
                    type="tel"
                    required
                    value={checkoutPhone}
                    onChange={(e) => setCheckoutPhone(e.target.value)}
                    placeholder={t('phonePlaceholder')}
                    className={`border w-full px-3.5 py-2.5 rounded-xl text-sm ${inputClass}`}
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider opacity-75 mb-1">
                    {t('addressLabel')}
                  </label>
                  <input
                    type="text"
                    required
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder={t('addressPlaceholder')}
                    className={`border w-full px-3.5 py-2.5 rounded-xl text-sm ${inputClass}`}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-rose-600 via-amber-600 to-amber-500 hover:opacity-95 text-white text-xs font-extrabold uppercase tracking-widest shadow-lg transition cursor-pointer"
                >
                  {t('checkoutBtn')}
                </button>
              </form>
            )}
          </aside>
        </div>
      )}

      {/* Bildirishnoma (Toast) */}
      {toast && (
        <div className={`fixed bottom-5 right-5 z-50 border border-amber-400/50 px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-2.5 text-xs font-bold ${surfaceClass}`}>
          <span className={`w-2.5 h-2.5 rounded-full ${goldBgClass}`} />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}