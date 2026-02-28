// ─── UNITS Object (verbatim from C-006 blueprint) ────────────
const UNITS = {
  length: {
    label: 'Length', icon: '📏', base: 'm',
    quick: [
      '1 in = 2.54 cm', '1 ft = 30.48 cm', '1 yd = 91.44 cm',
      '1 mi = 1.609 km', '1 nmi = 1.852 km'
    ],
    units: {
      mm:  { label: 'Millimeter',    sym: 'mm',  factor: 0.001     },
      cm:  { label: 'Centimeter',    sym: 'cm',  factor: 0.01      },
      m:   { label: 'Meter',         sym: 'm',   factor: 1         },
      km:  { label: 'Kilometer',     sym: 'km',  factor: 1000      },
      in:  { label: 'Inch',          sym: 'in',  factor: 0.0254    },
      ft:  { label: 'Foot',          sym: 'ft',  factor: 0.3048    },
      yd:  { label: 'Yard',          sym: 'yd',  factor: 0.9144    },
      mi:  { label: 'Mile',          sym: 'mi',  factor: 1609.344  },
      nmi: { label: 'Nautical Mile', sym: 'nmi', factor: 1852      }
    }
  },

  mass: {
    label: 'Mass', icon: '⚖️', base: 'g',
    quick: [
      '1 oz = 28.35 g', '1 lb = 453.6 g', '1 stone = 6.35 kg',
      '1 kg = 2.205 lb', '1 t = 1000 kg'
    ],
    units: {
      mg:    { label: 'Milligram',  sym: 'mg', factor: 0.001        },
      g:     { label: 'Gram',       sym: 'g',  factor: 1            },
      kg:    { label: 'Kilogram',   sym: 'kg', factor: 1000         },
      t:     { label: 'Metric Ton', sym: 't',  factor: 1000000      },
      oz:    { label: 'Ounce',      sym: 'oz', factor: 28.349523    },
      lb:    { label: 'Pound',      sym: 'lb', factor: 453.59237    },
      stone: { label: 'Stone',      sym: 'st', factor: 6350.29318   }
    }
  },

  temperature: {
    label: 'Temperature', icon: '🌡️', base: null,  // SPECIAL CASE
    quick: [
      '0°C = 32°F = 273.15 K', '100°C = 212°F = 373.15 K',
      '37°C = 98.6°F (body temp)', '20°C = 68°F (room temp)',
      '-40°C = -40°F (crossover)'
    ],
    units: {
      c: { label: 'Celsius',    sym: '°C' },
      f: { label: 'Fahrenheit', sym: '°F' },
      k: { label: 'Kelvin',     sym: 'K'  }
    }
  },

  speed: {
    label: 'Speed', icon: '💨', base: 'ms',
    quick: [
      '1 mph = 1.609 km/h', '1 knot = 1.852 km/h',
      '60 mph = 96.56 km/h', 'Mach 1 = 1235 km/h',
      '100 km/h = 62.14 mph'
    ],
    units: {
      ms:   { label: 'Meter/sec',      sym: 'm/s',  factor: 1         },
      kmh:  { label: 'Kilometer/h',    sym: 'km/h', factor: 0.277778  },
      mph:  { label: 'Mile/hour',      sym: 'mph',  factor: 0.44704   },
      kn:   { label: 'Knot',           sym: 'kn',   factor: 0.514444  },
      mach: { label: 'Mach (sea lvl)', sym: 'M',    factor: 340.29    }
    }
  },

  area: {
    label: 'Area', icon: '⏺️', base: 'm2',
    quick: [
      '1 acre = 4047 m²', '1 ha = 10,000 m²', '1 km² = 100 ha',
      '1 ft² = 929 cm²', '1 mi² = 2.59 km²'
    ],
    units: {
      mm2:  { label: 'Sq Millimeter', sym: 'mm²',  factor: 0.000001   },
      cm2:  { label: 'Sq Centimeter', sym: 'cm²',  factor: 0.0001     },
      m2:   { label: 'Sq Meter',      sym: 'm²',   factor: 1          },
      km2:  { label: 'Sq Kilometer',  sym: 'km²',  factor: 1000000    },
      in2:  { label: 'Sq Inch',       sym: 'in²',  factor: 0.00064516 },
      ft2:  { label: 'Sq Foot',       sym: 'ft²',  factor: 0.092903   },
      yd2:  { label: 'Sq Yard',       sym: 'yd²',  factor: 0.836127   },
      acre: { label: 'Acre',          sym: 'ac',   factor: 4046.8564  },
      ha:   { label: 'Hectare',       sym: 'ha',   factor: 10000      }
    }
  },

  volume: {
    label: 'Volume', icon: '🧃', base: 'l',
    quick: [
      '1 tsp = 4.93 ml', '1 tbsp = 14.79 ml', '1 cup = 236.6 ml',
      '1 US gal = 3.785 L', '1 UK gal = 4.546 L'
    ],
    units: {
      ml:     { label: 'Milliliter',  sym: 'ml',     factor: 0.001       },
      l:      { label: 'Liter',       sym: 'L',      factor: 1           },
      m3:     { label: 'Cubic Meter', sym: 'm³',     factor: 1000        },
      tsp:    { label: 'Teaspoon',    sym: 'tsp',    factor: 0.00492892  },
      tbsp:   { label: 'Tablespoon',  sym: 'tbsp',   factor: 0.01478676  },
      fl_oz:  { label: 'Fl Ounce',    sym: 'fl oz',  factor: 0.02957353  },
      cup:    { label: 'Cup (US)',     sym: 'cup',    factor: 0.23658824  },
      pt:     { label: 'Pint (US)',    sym: 'pt',     factor: 0.47317647  },
      qt:     { label: 'Quart (US)',   sym: 'qt',     factor: 0.94635295  },
      gal_us: { label: 'Gallon (US)', sym: 'gal',    factor: 3.78541178  },
      gal_uk: { label: 'Gallon (UK)', sym: 'gal UK', factor: 4.54609     }
    }
  },

  data: {
    label: 'Data', icon: '💾', base: 'byte',
    // SPECIAL CASE: two factor sets — SI (1KB=1000) and binary (1KiB=1024)
    quick: [
      '🔹 SI (Decimal): 1 KB = 1,000 bytes (marketing/networks)',
      '🔹 Binary: 1 KiB = 1,024 bytes (storage devices)',
      '1 byte = 8 bits', '1 GB (SI) = 1,000,000,000 bytes',
      '1 GiB = 1,073,741,824 bytes (actual storage)'
    ],
    units: {
      bit:  { label: 'Bit',      sym: 'bit', si: 0.125,            bin: 0.125            },
      byte: { label: 'Byte',     sym: 'B',   si: 1,                bin: 1                },
      kb:   { label: 'Kilobyte', sym: 'KB',  si: 1000,             bin: 1024             },
      mb:   { label: 'Megabyte', sym: 'MB',  si: 1000000,          bin: 1048576          },
      gb:   { label: 'Gigabyte', sym: 'GB',  si: 1000000000,       bin: 1073741824       },
      tb:   { label: 'Terabyte', sym: 'TB',  si: 1000000000000,    bin: 1099511627776    },
      pb:   { label: 'Petabyte', sym: 'PB',  si: 1000000000000000, bin: 1125899906842624 }
    }
  },

  angle: {
    label: 'Angle', icon: '📐', base: 'deg',
    quick: [
      '1 turn = 360°', '1 rad ≈ 57.296°', 'π rad = 180°',
      '1° = 60 arcmin', "1' = 60 arcsec"
    ],
    units: {
      // Base = degree. rad factor = 57.29578 (not PI/180 — factor converts TO base)
      deg:    { label: 'Degree',    sym: '°',    factor: 1           },
      rad:    { label: 'Radian',    sym: 'rad',  factor: 57.29577951 },
      grad:   { label: 'Gradian',   sym: 'grd',  factor: 0.9         },
      arcmin: { label: 'Arcminute', sym: "'",    factor: 0.01666667  },
      arcsec: { label: 'Arcsecond', sym: '"',    factor: 0.00027778  },
      turn:   { label: 'Turn',      sym: 'tr',   factor: 360         }
    }
  },

  pressure: {
    label: 'Pressure', icon: '💪', base: 'pa',
    quick: [
      '1 atm = 101,325 Pa', '1 bar = 100,000 Pa', '1 atm = 14.696 psi',
      'Tire: 30–35 psi', '1 mmHg = 133.32 Pa'
    ],
    units: {
      pa:   { label: 'Pascal',     sym: 'Pa',   factor: 1         },
      kpa:  { label: 'Kilopascal', sym: 'kPa',  factor: 1000      },
      mpa:  { label: 'Megapascal', sym: 'MPa',  factor: 1000000   },
      bar:  { label: 'Bar',        sym: 'bar',  factor: 100000    },
      psi:  { label: 'PSI',        sym: 'psi',  factor: 6894.757  },
      atm:  { label: 'Atmosphere', sym: 'atm',  factor: 101325    },
      mmhg: { label: 'mmHg',       sym: 'mmHg', factor: 133.322   },
      inhg: { label: 'inHg',       sym: 'inHg', factor: 3386.39   }
    }
  },

  power: {
    label: 'Power', icon: '⚡', base: 'w',
    quick: [
      '1 hp = 745.7 W', '1 kW = 1000 W', '1 BTU/h = 0.293 W',
      '1 MW = 1,000,000 W', '1 cal/s = 4.184 W'
    ],
    units: {
      w:     { label: 'Watt',       sym: 'W',     factor: 1       },
      kw:    { label: 'Kilowatt',   sym: 'kW',    factor: 1000    },
      mw:    { label: 'Megawatt',   sym: 'MW',    factor: 1000000 },
      hp:    { label: 'Horsepower', sym: 'hp',    factor: 745.7   },
      btu_h: { label: 'BTU/hour',   sym: 'BTU/h', factor: 0.29307 },
      cals:  { label: 'cal/second', sym: 'cal/s', factor: 4.184   }
    }
  },

  atoms: {
    label: 'Atoms/Moles', icon: '⚛️', base: 'atom',
    quick: [
      '1 mole = 6.022×10²³ atoms (Avogadro\'s number)',
      '1 mole of carbon = 12 grams', '1 mole of oxygen = 32 grams',
      '1 mole of hydrogen = 1 gram', '1 molecule contains multiple atoms'
    ],
    units: {
      atom:  { label: 'Single Atom',     sym: 'atom',   factor: 1                    },
      mole:  { label: 'Mole',            sym: 'mol',    factor: 602214076000000000  },
      kmol:  { label: 'Kilomole',        sym: 'kmol',   factor: 602214076000000000000 },
      mmol:  { label: 'Millimole',       sym: 'mmol',   factor: 602214076000000      },
      umol:  { label: 'Micromole',       sym: 'μmol',   factor: 602214076000        },
      nmol:  { label: 'Nanomole',        sym: 'nmol',   factor: 602214076          }
    }
  }
};

// ─── State ────────────────────────────────────────────────────
const state = {
  category:    'length',
  fromUnit:    'km',
  toUnit:      'mi',
  inputValue:  '',
  precision:   4,
  siMode:      true,
  searchQuery: '',
  favorites:   []
};

const FAV_KEY = 'uc_favorites';

// ─── Conversion ───────────────────────────────────────────────

function convertTemp(value, from, to) {
  if (from === to) return value;
  const toCelsius = {
    c: v => v,
    f: v => (v - 32) * 5 / 9,
    k: v => v - 273.15
  };
  const fromCelsius = {
    c: v => v,
    f: v => v * 9 / 5 + 32,
    k: v => v + 273.15
  };
  return fromCelsius[to](toCelsius[from](value));
}

function convertData(value, from, to) {
  const mode = state.siMode ? 'si' : 'bin';
  return value * UNITS.data.units[from][mode] / UNITS.data.units[to][mode];
}

function convert(value, fromKey, toKey, category) {
  if (isNaN(value)) return '';
  if (category === 'temperature') return convertTemp(value, fromKey, toKey);
  if (category === 'data') return convertData(value, fromKey, toKey);
  const from = UNITS[category].units[fromKey].factor;
  const to   = UNITS[category].units[toKey].factor;
  if (to === 0) return '∞';
  return (value * from) / to;
}

function formatNumber(n, precision) {
  if (n === '' || n === undefined) return '—';
  const num = typeof n === 'string' ? parseFloat(n) : n;
  if (isNaN(num)) return '—';
  if (num === 0) return '0';
  const abs = Math.abs(num);
  if (abs >= 0.001 && abs < 1000000) return parseFloat(num.toFixed(precision)).toString();
  return num.toPrecision(6);
}

function getFormula(fromKey, toKey, category) {
  if (category === 'temperature') {
    const pairs = {
      'c→f': 'F = C × 9/5 + 32',  'f→c': 'C = (F − 32) × 5/9',
      'c→k': 'K = C + 273.15',     'k→c': 'C = K − 273.15',
      'f→k': 'K = (F − 32) × 5/9 + 273.15',
      'k→f': 'F = (K − 273.15) × 9/5 + 32'
    };
    return pairs[`${fromKey}→${toKey}`] || '';
  }
  if (category === 'data') {
    const mode = state.siMode ? 'SI (base 1000)' : 'Binary (base 1024)';
    const f = UNITS.data.units[fromKey];
    const t = UNITS.data.units[toKey];
    const ratio = convertData(1, fromKey, toKey);
    const explanation = state.siMode ? 
      '✓ Marketing/Networks' : 
      '✓ Storage devices';
    return `1 ${f.sym} (${mode}) = ${formatNumber(ratio, state.precision)} ${t.sym} — ${explanation}`;
  }
  if (category === 'atoms') {
    const f = UNITS.atoms.units[fromKey];
    const t = UNITS.atoms.units[toKey];
    const ratio = f.factor / t.factor;
    if (fromKey === 'mole' || toKey === 'mole' || fromKey === 'kmol' || toKey === 'kmol') {
      return `Avogadro's number: 1 mole = 6.022×10²³ atoms (multiply/divide as needed)`;
    }
    return `1 ${f.sym} = ${formatNumber(ratio, state.precision)} ${t.sym}`;
  }
  const cat = UNITS[category];
  if (!cat || !cat.units[fromKey] || !cat.units[toKey]) return '';
  const f = cat.units[fromKey];
  const t = cat.units[toKey];
  const ratio = f.factor / t.factor;
  return `1 ${f.sym} = ${formatNumber(ratio, state.precision)} ${t.sym}`;
}

// ─── Favorites ────────────────────────────────────────────────

function loadFavorites() {
  try {
    state.favorites = JSON.parse(localStorage.getItem(FAV_KEY)) || [];
  } catch (_) {
    state.favorites = [];
  }
}

function saveFavorites() {
  try { localStorage.setItem(FAV_KEY, JSON.stringify(state.favorites)); } catch (_) {}
}

function addFavorite() {
  if (state.favorites.length >= 8) return;
  const fav = { category: state.category, from: state.fromUnit, to: state.toUnit };
  const exists = state.favorites.some(f => f.category === fav.category && f.from === fav.from && f.to === fav.to);
  if (!exists) {
    state.favorites.push(fav);
    saveFavorites();
    render();
  }
}

// ─── Dropdowns ───────────────────────────────────────────────

function buildOptions(selectEl, unitKeys, activeKey, searchQuery) {
  const q = searchQuery.toLowerCase();
  selectEl.innerHTML = '';
  let firstVisible = null;
  unitKeys.forEach(key => {
    const u = UNITS[state.category].units[key];
    if (!u) return;
    const matches = !q ||
      u.label.toLowerCase().includes(q) ||
      u.sym.toLowerCase().includes(q) ||
      key.toLowerCase().includes(q);
    if (!matches) return;
    if (!firstVisible) firstVisible = key;
    const opt = document.createElement('option');
    opt.value = key;
    opt.textContent = `${u.label} (${u.sym})`;
    if (key === activeKey) opt.selected = true;
    selectEl.appendChild(opt);
  });
  // If active unit was filtered out, auto-select first visible
  if (firstVisible && !unitKeys.includes(activeKey)) return firstVisible;
  return activeKey;
}

// ─── Render ──────────────────────────────────────────────────

function render() {
  const cat = UNITS[state.category];
  const unitKeys = Object.keys(cat.units);

  // Category nav
  const nav = document.querySelector('.category-nav');
  nav.innerHTML = Object.entries(UNITS)
    .sort((a, b) => a[1].label.localeCompare(b[1].label))
    .map(([key, c]) => `
    <button class="cat-btn${state.category === key ? ' active' : ''}" data-cat="${key}">
      <span class="cat-icon">${c.icon}</span>${c.label}
    </button>
  `).join('');

  // Dropdowns (filtered by search)
  const fromSel = document.getElementById('from-select');
  const toSel   = document.getElementById('to-select');
  state.fromUnit = buildOptions(fromSel, unitKeys, state.fromUnit, state.searchQuery);
  state.toUnit   = buildOptions(toSel,   unitKeys, state.toUnit,   state.searchQuery);

  // SI toggle (data category only)
  const siToggle = document.getElementById('si-toggle');
  siToggle.hidden = state.category !== 'data';
  document.getElementById('si-check').checked = state.siMode;

  // Conversion result
  const rawVal = state.inputValue.replace(',', '.');
  const numVal = parseFloat(rawVal);
  const result = (!isNaN(numVal) && state.fromUnit && state.toUnit)
    ? convert(numVal, state.fromUnit, state.toUnit, state.category)
    : '';
  const toOutput = document.getElementById('to-output');
  toOutput.textContent = result !== '' ? formatNumber(result, state.precision) : '—';

  // Formula
  document.getElementById('formula-display').textContent =
    getFormula(state.fromUnit, state.toUnit, state.category);

  // Quick reference
  const ql = document.getElementById('quick-list');
  ql.innerHTML = cat.quick.map(q => `<li>${q}</li>`).join('');

  // Precision buttons
  document.querySelectorAll('.prec-btn').forEach(btn => {
    btn.classList.toggle('active', parseInt(btn.dataset.prec) === state.precision);
  });

  // Favorites bar
  const favBar = document.getElementById('favorites-bar');
  if (state.favorites.length === 0) {
    favBar.hidden = true;
  } else {
    favBar.hidden = false;
    favBar.innerHTML = state.favorites.map((f, i) => {
      const c = UNITS[f.category];
      const fromSym = c?.units[f.from]?.sym || f.from;
      const toSym   = c?.units[f.to]?.sym || f.to;
      return `<button class="fav-chip" data-fav="${i}">${fromSym} → ${toSym}</button>`;
    }).join('');
  }
}

// ─── Event Handlers ───────────────────────────────────────────

function switchCategory(catKey) {
  state.category = catKey;
  const units = Object.keys(UNITS[catKey].units);
  state.fromUnit = units[0];
  state.toUnit   = units[1] || units[0];
  state.searchQuery = '';
  document.getElementById('search-input').value = '';

  // Fade output while switching
  const out = document.getElementById('to-output');
  out.classList.add('fade');
  setTimeout(() => { render(); out.classList.remove('fade'); }, 150);
}

function handleSwap() {
  const btn = document.getElementById('swap-btn');
  const currentOutput = document.getElementById('to-output').textContent;

  [state.fromUnit, state.toUnit] = [state.toUnit, state.fromUnit];

  // Put the result value into the input
  if (currentOutput && currentOutput !== '—') {
    state.inputValue = currentOutput;
    document.getElementById('from-input').value = currentOutput;
  }

  // Spin animation
  btn.classList.add('spinning');
  setTimeout(() => btn.classList.remove('spinning'), 200);

  render();
}

// ─── Init ─────────────────────────────────────────────────────

function init() {
  loadFavorites();
  render();

  // Category nav (delegated)
  document.querySelector('.category-nav').addEventListener('click', e => {
    const btn = e.target.closest('.cat-btn');
    if (btn) switchCategory(btn.dataset.cat);
  });

  // From input
  document.getElementById('from-input').addEventListener('input', function () {
    state.inputValue = this.value;
    render();
  });

  // From/to select
  document.getElementById('from-select').addEventListener('change', function () {
    state.fromUnit = this.value;
    render();
  });

  document.getElementById('to-select').addEventListener('change', function () {
    state.toUnit = this.value;
    render();
  });

  // Swap
  document.getElementById('swap-btn').addEventListener('click', handleSwap);

  // Copy result
  document.getElementById('copy-btn').addEventListener('click', function () {
    const val = document.getElementById('to-output').textContent;
    if (val && val !== '—') {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(val).catch(() => {});
      }
      this.textContent = '✓';
      setTimeout(() => { this.textContent = '⎘'; }, 1200);
    }
  });

  // Favorite
  document.getElementById('fav-btn').addEventListener('click', addFavorite);

  // Favorites bar (delegated)
  document.getElementById('favorites-bar').addEventListener('click', e => {
    const chip = e.target.closest('.fav-chip');
    if (!chip) return;
    const fav = state.favorites[parseInt(chip.dataset.fav)];
    if (!fav) return;
    state.category  = fav.category;
    state.fromUnit  = fav.from;
    state.toUnit    = fav.to;
    state.searchQuery = '';
    document.getElementById('search-input').value = '';
    render();
  });

  // Precision
  document.querySelectorAll('.prec-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.precision = parseInt(btn.dataset.prec);
      render();
    });
  });

  // SI toggle
  document.getElementById('si-check').addEventListener('change', function () {
    state.siMode = this.checked;
    render();
  });

  // Search
  document.getElementById('search-input').addEventListener('input', function () {
    state.searchQuery = this.value;
    render();
  });
}

document.addEventListener('DOMContentLoaded', init);
