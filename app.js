const MENUS = {
  food: [
    {
      title: 'Pizza, 29 cm',
      note: 'Pizzadoboz: +250 Ft',
      numbered: true,
      items: [
        { name: 'Prosciutto', desc: 'sonka, sajt', price: 2800 },
        { name: 'Quattro Formaggi', desc: '4 féle sajt', price: 2700 },
        { name: 'Capricciosa', desc: 'sonka, gomba, sajt', price: 2900 },
        { name: 'Salami', desc: 'szalámi, sajt', price: 2900 },
        { name: 'Diavolo', desc: 'szalámi, hagyma, csípős pepperoni, sajt', price: 3050, hot: true },
        { name: 'Tonno', desc: 'tonhal, hagyma, sajt', price: 3050 },
        { name: 'Provinciale', desc: 'sonka, kukorica, sajt', price: 3050 },
        { name: 'Quattro Stagioni', desc: 'sonka, gomba, szalámi, pepperoni, sajt', price: 3050 },
        { name: 'Son-Go-Ku', desc: 'sonka, gomba, kukorica, sajt', price: 3050 },
        { name: 'Papa Gino', desc: 'bacon, kolbász, hagyma, paprika, sajt', price: 3050 },
        { name: 'Hawaii', desc: 'sonka, ananász, sajt', price: 3050 },
        { name: 'Cardinale', desc: 'sonka, bacon, kukorica, pepperoni, sajt', price: 3050 },
        { name: 'Casa', desc: 'tejföl, bacon, fokhagyma, sajt', price: 3050 },
        { name: 'Gyrosos', desc: 'tejföl, gyroshús, lilahagyma, sajt', price: 3150 },
      ],
    },
    {
      title: 'Hamburger',
      note: 'Csomagolás: +150 Ft',
      items: [
        {
          name: 'Smash burger',
          desc: 'hamburger buci, 1 hús, cheddar, csemegeuborka, szósz',
          price: 1590,
        },
        {
          name: 'Smash burger hasábburgonyával',
          desc: 'hamburger buci, 1 hús, cheddar, csemegeuborka, szósz + hasábburgonya',
          price: 2390,
        },
        {
          name: 'Smash burger dupla hússal',
          desc: 'hamburger buci, 2 hús, cheddar, csemegeuborka, szósz',
          price: 2290,
        },
        {
          name: 'Smash burger dupla hússal, hasábburgonyával',
          desc: 'hamburger buci, 2 hús, cheddar, csemegeuborka, szósz + hasábburgonya',
          price: 3090,
        },
      ],
    },
    {
      title: 'Gyros tál',
      note: 'Elviteles doboz: +250 Ft. Plusz öntet: +200 Ft.',
      items: [
        {
          name: 'Gyros tál',
          desc: 'gyros hús, hasábburgonya, saláta, öntet (fokhagymás vagy csípős)',
          price: 3100,
        },
      ],
    },
    {
      title: 'Meleg ételek',
      note: 'Hasábburgonyához a csomagolás +150 Ft, a ketchup, mustár, majonéz 100 Ft/db.',
      items: [
        { name: 'Velős kenyér', desc: 'fűszerezett velő pirított kenyéren', price: 1700 },
        { name: 'Sültes szendvics', desc: 'sült karaj, zsemle, csalamádé', price: 800 },
        { name: 'Melegszendvics', desc: 'sonkás-sajtos', price: 950 },
        { name: 'Virsli, 1 pár', desc: 'zsemlével', price: 850 },
        { name: 'Hasábburgonya', desc: 'frissen sütve', priceText: '850 Ft/adag' },
      ],
    },
  ],

  drinks: [
    {
      title: 'Csapolt sörök',
      note: 'Helyben csapolva',
      items: [
        { name: 'Kőbányai pohár', desc: '0,3 l', price: 380 },
        { name: 'Kőbányai korsó', desc: '0,5 l', price: 620 },
        { name: 'Dreher pohár', desc: '0,3 l', price: 470 },
        { name: 'Dreher korsó', desc: '0,5 l', price: 780 },
      ],
    },
    {
      title: 'Üveges sörök',
      note: 'Hűtve kínálva',
      items: [
        { name: 'Heineken', desc: '0,33 l', price: 730 },
        { name: 'Peroni', desc: '0,33 l', price: 750 },
        { name: 'Pilsner Urquell', desc: '0,33 l', price: 730 },
        { name: 'Dreher 24 (alkoholmentes)', desc: '0,33 l', price: 590 },
        { name: 'Soproni', desc: '0,5 l', price: 660 },
      ],
    },
    {
      title: 'Borok és pezsgők',
      note: 'Folyóborok deciliterenként, palackozott tételek 0,75 l kiszerelésben.',
      items: [
        { name: 'Feind Chardonnay (folyóbor)', desc: 'száraz fehérbor', priceText: '260 Ft/dl' },
        { name: 'Feind Vörös (folyóbor)', desc: 'vörösbor', priceText: '260 Ft/dl' },
        { name: 'Feind Rosé (folyóbor)', desc: 'rosé', priceText: '260 Ft/dl' },
        { name: 'Szóda (bor mellé)', desc: 'fröccshöz', priceText: '60 Ft/dl' },
        { name: 'Feind Irsai Olivér', desc: 'palackozott, 0,75 l', price: 2700 },
        { name: 'Feind Chardonnay', desc: 'palackozott, 0,75 l', price: 2700 },
        { name: 'Feind Rosé', desc: 'palackozott, 0,75 l', price: 2700 },
        { name: 'Törley Charmant Doux', desc: 'pezsgő, 0,75 l', price: 2700 },
        { name: 'Martini Asti', desc: 'pezsgő, 0,75 l', price: 4400 },
      ],
    },
    {
      title: 'Üdítők, ásványvizek és limonádék',
      note: 'Üdítők 0,25 l, ásványvizek 0,33 l, limonádék 4 dl kiszerelésben.',
      items: [
        { name: 'Coca-Cola / Coca-Cola Zero', desc: '0,25 l', price: 560 },
        { name: 'Sprite / Kinley Gyömbér / Tonic', desc: '0,25 l', price: 560 },
        { name: 'Fanta narancs', desc: '0,25 l', price: 560 },
        { name: 'Cappy alma / őszibarack', desc: '0,25 l', price: 660 },
        { name: 'Cappy narancs / eper', desc: '0,25 l', price: 660 },
        { name: 'Fuzetea citrom / barack', desc: '0,25 l', price: 560 },
        { name: 'NaturAqua dús / mentes', desc: '0,33 l', price: 450 },
        { name: 'Szóda', desc: 'kimérve', priceText: '120 Ft/dl' },
        {
          name: 'Limonádé (4 dl)',
          desc: 'citrom, bodza, eper, mangó, cukormentes málna vagy bodza',
          price: 850,
        },
      ],
    },
    {
      title: 'Röviditalok',
      note: 'Az árak 2 cl / 4 cl mennyiségre értendők.',
      items: [
        { name: 'Unicum, Unicum Szilva', desc: '2 cl / 4 cl', priceText: '450 / 900 Ft' },
        { name: 'Jägermeister', desc: '2 cl / 4 cl', priceText: '450 / 900 Ft' },
        { name: 'Finlandia', desc: '2 cl / 4 cl', priceText: '450 / 900 Ft' },
        { name: 'Eristoff', desc: '2 cl / 4 cl', priceText: '450 / 900 Ft' },
        { name: 'Bacardi', desc: '2 cl / 4 cl', priceText: '450 / 900 Ft' },
        { name: 'Portorico', desc: '2 cl / 4 cl', priceText: '450 / 900 Ft' },
        { name: 'Metaxa', desc: '2 cl / 4 cl', priceText: '450 / 900 Ft' },
        { name: 'Bombay gin', desc: '2 cl / 4 cl', priceText: '450 / 900 Ft' },
        { name: "Hendrick's gin", desc: '2 cl / 4 cl', priceText: '650 / 1 300 Ft' },
        { name: 'Tequila Sierra Silver', desc: '2 cl / 4 cl', priceText: '450 / 900 Ft' },
        { name: "Ballantine's", desc: '2 cl / 4 cl', priceText: '450 / 900 Ft' },
        { name: "Jack Daniel's", desc: '2 cl / 4 cl', priceText: '500 / 1 000 Ft' },
        { name: 'Baileys', desc: '2 cl / 4 cl', priceText: '500 / 1 000 Ft' },
        { name: 'Szilvapálinka', desc: '2 cl / 4 cl', priceText: '500 / 1 000 Ft' },
      ],
    },
    {
      title: 'Spritz – Koktél',
      note: 'Frissen keverve',
      items: [
        { name: 'Aperol Spritz', desc: '', price: 1700 },
        { name: 'Hugo Spritz', desc: '', price: 1500 },
        { name: 'Mojito', desc: '', price: 1400 },
        { name: 'Gin Tonic', desc: '', price: 1700 },
      ],
    },
    {
      title: 'Kávé',
      note: 'Frissen őrölt szemes kávéból.',
      items: [
        { name: 'Espresso, Lungo', desc: '', price: 540 },
        { name: 'Espresso macchiato', desc: '', price: 560 },
        { name: 'Cortado', desc: '', price: 730 },
        { name: 'Cappuccino', desc: '', price: 760 },
        { name: 'Kapuzíner', desc: '', price: 810 },
        { name: 'Caffè latte', desc: '', price: 790 },
        { name: 'Jeges cappuccino', desc: '', price: 770 },
        { name: 'Jeges latte', desc: '', price: 800 },
      ],
      extrasTitle: 'Kiegészítők és ízesítők',
      extras: [
        {
          name: 'Kávéízesítők',
          desc: 'karamell, kókusz, vanília, cukormentes mogyoró, fahéj',
          priceText: '+170 Ft',
        },
        { name: 'Koffeinmentes kávé', desc: '', priceText: '+100 Ft' },
        { name: 'Laktózmentes tej', desc: '', priceText: '+100 Ft' },
        { name: 'Mandulatej', desc: '', priceText: '+200 Ft' },
        { name: 'Tej', desc: '1 dl', priceText: '+60 Ft' },
        { name: 'Elviteles pohár', desc: '', price: 60 },
      ],
    },
    {
      title: 'Forrócsoki és tea',
      note: 'Elviteles pohár: 60 Ft.',
      items: [
        {
          name: 'Forrócsoki',
          desc: 'classic, fehér, mogyoró, banán, mézeskalács, narancs, cukormentes classic',
          price: 870,
        },
        {
          name: 'Althaus tea',
          desc: 'fekete, pirosgyümölcs, zöld, perzsaalma, citrom-menta, rooibos-vanilla toffee',
          price: 710,
        },
        { name: 'Méz', desc: 'teához', price: 150 },
      ],
    },
  ],
};

const ZONES = [
  {
    name: 'A zóna',
    info: 'díj 400 Ft, 6 000 Ft felett ingyenes',
    min: '3 000 Ft',
    cities: [
      { name: 'Vát', km: 0 },
      { name: 'Vép', km: 4 },
      { name: 'Szeleste', km: 5 },
      { name: 'Nemesbőd', km: 6 },
    ],
  },
  {
    name: 'B zóna',
    info: 'díj 900 Ft, 9 000 Ft felett ingyenes',
    min: '5 000 Ft',
    cities: [
      { name: 'Sárvár', km: 10 },
      { name: 'Gencsapáti', km: 9 },
      { name: 'Ölbő', km: 10 },
      { name: 'Vasszécseny', km: 11 },
    ],
  },
  {
    name: 'C zóna',
    info: 'díj 1 500 Ft, 12 000 Ft felett ingyenes',
    min: '8 000 Ft',
    cities: [
      { name: 'Szombathely (északi városrészek)', km: 15 },
      { name: 'Ják', km: 17 },
      { name: 'Bozzai', km: 18 },
    ],
  },
];

// Nyitvatartás (day: 1 = hétfő ... 6 = szombat, 0 = vasárnap)
const HOURS = [
  { day: 1, label: 'Hétfő', time: '06:00 – 21:00' },
  { day: 2, label: 'Kedd', time: '06:00 – 21:00' },
  { day: 3, label: 'Szerda', time: '06:00 – 21:00' },
  { day: 4, label: 'Csütörtök', time: '06:00 – 21:00' },
  { day: 5, label: 'Péntek', time: '06:00 – 22:00' },
  { day: 6, label: 'Szombat', time: '07:00 – 22:00' },
  { day: 0, label: 'Vasárnap', time: '07:00 – 20:00' },
];

const priceFormatter = new Intl.NumberFormat('hu-HU');
const formatPrice = (item) =>
  item.priceText ?? `${priceFormatter.format(item.price)} Ft`;

const normalize = (text) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

function renderItem(item, idx, numbered = false) {
  const label = numbered ? `${idx + 1}. ${item.name}` : item.name;
  const badge = item.hot ? '<span class="hot">csípős</span>' : '';

  return `
    <li>
      <div class="row">
        <span class="nm">${label}${badge}</span>
        <span class="dots"></span>
        <span class="pr">${formatPrice(item)}</span>
      </div>
      ${item.desc ? `<div class="ds">${item.desc}</div>` : ''}
    </li>`;
}

function renderMenu(tab = 'food') {
  const container = document.getElementById('menu');
  const categories = MENUS[tab];
  if (!container || !categories) return;

  container.innerHTML = categories
    .map(
      (category) => `
      <div class="cat">
        <div>
          <h3>${category.title}</h3>
          ${category.note ? `<div class="note">${category.note}</div>` : ''}
        </div>
        <div>
          <ul class="items${category.items.length < 3 ? ' one' : ''}">
            ${category.items.map((item, idx) => renderItem(item, idx, category.numbered)).join('')}
          </ul>
          ${
            category.extras
              ? `
              <div class="cat-extras">
                <h4>${category.extrasTitle ?? 'Kiegészítők'}</h4>
                <ul class="items">
                  ${category.extras.map((item, idx) => renderItem(item, idx)).join('')}
                </ul>
              </div>`
              : ''
          }
        </div>
      </div>`
    )
    .join('');
}

function initMenuTabs() {
  const tabs = document.querySelectorAll('.menu-tab');
  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabs.forEach((t) => {
        const active = t === btn;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderMenu(btn.dataset.tab);
    });
  });
}

function renderZones() {
  const container = document.getElementById('zones');
  if (!container) return;

  container.innerHTML = ZONES.map(
    (zone) => `
      <div class="zone" data-zone="${zone.name}">
        <h3>${zone.name}<small>${zone.info}</small></h3>
        <ul>
          ${zone.cities
            .map(
              (city) => `
                <li data-key="${normalize(city.name)}">
                  <span class="city-name">${city.name}</span>
                  <span class="dist">${city.km ? `kb. ${city.km} km` : 'helyben'}</span>
                </li>`
            )
            .join('')}
        </ul>
        <div class="zone-min">Minimum rendelés: ${zone.min}</div>
      </div>`
  ).join('');
}

function renderHours() {
  const tbody = document.getElementById('hours-body');
  if (!tbody) return;

  const today = new Date().getDay();

  tbody.innerHTML = HOURS.map(({ day, label, time }) => {
    const isToday = day === today;
    const badge = isToday ? '<span class="today-badge">Ma</span>' : '';
    return `
      <tr class="${isToday ? 'today' : ''}">
        <th scope="row">${label}${badge}</th>
        <td>${time}</td>
      </tr>`;
  }).join('');
}

function initDeliverySearch() {
  const input = document.getElementById('q');
  const result = document.getElementById('res');
  if (!input || !result) return;

  const zoneItems = [...document.querySelectorAll('.zone li')];

  input.addEventListener('input', () => {
    const query = normalize(input.value);
    const matches = [];

    for (const item of zoneItems) {
      const isMatch = query.length > 1 && item.dataset.key.includes(query);
      item.classList.toggle('hit', isMatch);
      if (isMatch) matches.push(item);
    }

    if (query.length < 2) {
      result.textContent = '';
      return;
    }

    if (matches.length === 1) {
      const cityName = matches[0].querySelector('.city-name').textContent;
      const zoneName = matches[0].closest('.zone').dataset.zone;
      result.textContent = `${cityName} a kiszállítási körzetünkbe tartozik (${zoneName}).`;
    } else if (matches.length > 1) {
      result.textContent = 'Több egyező települést találtunk, sárgával kiemeltük őket a listán.';
    } else {
      result.textContent =
        'Ez a település nem szerepel a listán. Egyedi szállítási igény esetén érdeklődjön telefonon.';
    }
  });
}

function initMobileNav() {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('main-nav');
  if (!toggle || !nav) return;

  const setOpen = (isOpen) => {
    nav.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  };

  toggle.addEventListener('click', () => {
    setOpen(!nav.classList.contains('open'));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });
}

// Inicializálás
renderMenu('food');
initMenuTabs();
renderZones();
renderHours();
initDeliverySearch();
initMobileNav();

const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}