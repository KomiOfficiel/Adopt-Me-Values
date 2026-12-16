// Base de données des Pets Adopt Me (valeurs FR & demande sur 3)
const PETS_DB = [
  // ==================== HIGH TIERS ====================
  { id: 'bat-dragon', name: 'Bat Dragon', customImgUrl: 'https://i.ibb.co/fzdWZnF8/Bat-Dragon.webp', category: 'Pets', rarity: 'Legendary', frValue: 5.6, demand: 3, defaultPotions: ['F', 'R'] },
  { id: 'shadow-dragon', name: 'Shadow Dragon', category: 'Pets', rarity: 'Legendary', frValue: 3.87, demand: 3, defaultPotions: ['F', 'R'] },
  { id: 'giraffe', name: 'Giraffe', category: 'Pets', rarity: 'Legendary', frValue: 2.35, demand: 3, defaultPotions: ['F', 'R'] },
  { id: 'frost-dragon', name: 'Frost Dragon', category: 'Pets', rarity: 'Legendary', frValue: 1.85, demand: 3, defaultPotions: ['F', 'R'] },
  { id: 'owl', name: 'Owl', category: 'Pets', rarity: 'Legendary', frValue: 1.4, demand: 3, defaultPotions: ['F', 'R'] },
  { id: 'parrot', name: 'Parrot', category: 'Pets', rarity: 'Legendary', frValue: 1.13, demand: 3, defaultPotions: ['F', 'R'] },
  { id: 'crow', name: 'Crow', category: 'Pets', rarity: 'Legendary', frValue: 1.04, demand: 3, defaultPotions: ['F', 'R'] },
  { id: 'giant-panda', name: 'Giant Panda', category: 'Pets', rarity: 'Legendary', frValue: 1.025, demand: 3, defaultPotions: ['F', 'R'] },
  { id: 'balloon-unicorn', name: 'Balloon Unicorn', category: 'Pets', rarity: 'Legendary', frValue: 0.98, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'african-wild-dog', name: 'African Wild Dog', category: 'Pets', rarity: 'Ultra-Rare', frValue: 0.91, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'haetae', name: 'Haetae', category: 'Pets', rarity: 'Legendary', frValue: 0.77, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'evil-unicorn', name: 'Evil Unicorn', category: 'Pets', rarity: 'Legendary', frValue: 0.685, demand: 3, defaultPotions: ['F', 'R'] },
  { id: 'blazing-lion', name: 'Blazing Lion', category: 'Pets', rarity: 'Legendary', frValue: 0.65, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'cryptid', name: 'Cryptid', category: 'Pets', rarity: 'Legendary', frValue: 0.635, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'orchid-butterfly', name: 'Orchid Butterfly', category: 'Pets', rarity: 'Legendary', frValue: 0.6, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'amethyst-penguin', name: 'Amethyst Penguin', category: 'Pets', rarity: 'Legendary', frValue: 0.58, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'hedgehog', name: 'Hedgehog', category: 'Pets', rarity: 'Ultra-Rare', frValue: 0.5, demand: 3, defaultPotions: ['F', 'R'] },
  { id: 'dalmatian', name: 'Dalmatian', category: 'Pets', rarity: 'Ultra-Rare', frValue: 0.395, demand: 3, defaultPotions: ['F', 'R'] },
  { id: 'mini-pig', name: 'Mini Pig', category: 'Pets', rarity: 'Ultra-Rare', frValue: 0.34, demand: 3, defaultPotions: ['F', 'R'] },
  { id: 'arctic-reindeer', name: 'Arctic Reindeer', category: 'Pets', rarity: 'Legendary', frValue: 0.34, demand: 3, defaultPotions: ['F', 'R'] },

  // ==================== MID TIERS & EXOTICS ====================
  { id: 'albino-monkey', name: 'Albino Monkey', category: 'Pets', rarity: 'Legendary', frValue: 0.28, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'monkey-king', name: 'Monkey King', category: 'Pets', rarity: 'Legendary', frValue: 0.31, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'turtle', name: 'Turtle', category: 'Pets', rarity: 'Legendary', frValue: 0.23, demand: 3, defaultPotions: ['F', 'R'] },
  { id: 'cow', name: 'Cow', category: 'Pets', rarity: 'Rare', frValue: 0.22, demand: 3, defaultPotions: ['F', 'R'] },
  { id: 'kangaroo', name: 'Kangaroo', category: 'Pets', rarity: 'Legendary', frValue: 0.14, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'strawberry-shortcake-bat-dragon', name: 'Strawberry Shortcake Bat Dragon', category: 'Pets', rarity: 'Legendary', frValue: 0.16, demand: 3, defaultPotions: ['F', 'R'] },
  { id: 'chocolate-chip-bat-dragon', name: 'Chocolate Chip Bat Dragon', category: 'Pets', rarity: 'Legendary', frValue: 0.15, demand: 3, defaultPotions: ['F', 'R'] },
  { id: 'fairy-bat-dragon', name: 'Fairy Bat Dragon', category: 'Pets', rarity: 'Legendary', frValue: 0.14, demand: 3, defaultPotions: ['F', 'R'] },
  { id: 'vampire-dragon', name: 'Vampire Dragon', category: 'Pets', rarity: 'Legendary', frValue: 0.11, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'undead-jousting-horse', name: 'Undead Jousting Horse', category: 'Pets', rarity: 'Legendary', frValue: 0.15, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'pelican', name: 'Pelican', category: 'Pets', rarity: 'Ultra-Rare', frValue: 0.29, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'peppermint-penguin', name: 'Peppermint Penguin', category: 'Pets', rarity: 'Ultra-Rare', frValue: 0.17, demand: 3, defaultPotions: ['F', 'R'] },
  { id: 'caterpillar', name: 'Caterpillar', category: 'Pets', rarity: 'Ultra-Rare', frValue: 0.16, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'hot-doggo', name: 'Hot Doggo', category: 'Pets', rarity: 'Legendary', frValue: 0.18, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'goose', name: 'Goose', category: 'Pets', rarity: 'Rare', frValue: 0.14, demand: 3, defaultPotions: ['F', 'R'] },
  { id: 'elephant', name: 'Elephant', category: 'Pets', rarity: 'Rare', frValue: 0.13, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'blue-dog', name: 'Blue Dog', category: 'Pets', rarity: 'Uncommon', frValue: 0.19, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'pink-cat', name: 'Pink Cat', category: 'Pets', rarity: 'Uncommon', frValue: 0.11, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'flamingo', name: 'Flamingo', category: 'Pets', rarity: 'Ultra-Rare', frValue: 0.15, demand: 3, defaultPotions: ['F', 'R'] },
  { id: 'lion', name: 'Lion', category: 'Pets', rarity: 'Ultra-Rare', frValue: 0.14, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'crocodile', name: 'Crocodile', category: 'Pets', rarity: 'Ultra-Rare', frValue: 0.12, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'hyena', name: 'Hyena', category: 'Pets', rarity: 'Rare', frValue: 0.08, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'shrew', name: 'Shrew', category: 'Pets', rarity: 'Rare', frValue: 0.07, demand: 2, defaultPotions: ['F', 'R'] },

  // ==================== LEGENDARIES CLASSIQUES ====================
  { id: 'frost-fury', name: 'Frost Fury', category: 'Pets', rarity: 'Legendary', frValue: 0.07, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'lavender-dragon', name: 'Lavender Dragon', category: 'Pets', rarity: 'Legendary', frValue: 0.06, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'dancing-dragon', name: 'Dancing Dragon', category: 'Pets', rarity: 'Legendary', frValue: 0.06, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'ghost-dragon', name: 'Ghost Dragon', category: 'Pets', rarity: 'Legendary', frValue: 0.065, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'ice-golem', name: 'Ice Golem', category: 'Pets', rarity: 'Legendary', frValue: 0.055, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'queen-bee', name: 'Queen Bee', category: 'Pets', rarity: 'Legendary', frValue: 0.045, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'phoenix', name: 'Phoenix', category: 'Pets', rarity: 'Legendary', frValue: 0.035, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'goldhorn', name: 'Goldhorn', category: 'Pets', rarity: 'Legendary', frValue: 0.03, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'shark', name: 'Shark', category: 'Pets', rarity: 'Legendary', frValue: 0.03, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'octopus', name: 'Octopus', category: 'Pets', rarity: 'Legendary', frValue: 0.03, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'dodo', name: 'Dodo', category: 'Pets', rarity: 'Legendary', frValue: 0.035, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 't-rex', name: 'T-Rex', category: 'Pets', rarity: 'Legendary', frValue: 0.035, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'snow-owl', name: 'Snow Owl', category: 'Pets', rarity: 'Legendary', frValue: 0.025, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'skele-rex', name: 'Skele-Rex', category: 'Pets', rarity: 'Legendary', frValue: 0.04, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'unicorn', name: 'Unicorn', category: 'Pets', rarity: 'Legendary', frValue: 0.03, demand: 3, defaultPotions: ['F', 'R'] },
  { id: 'dragon', name: 'Dragon', category: 'Pets', rarity: 'Legendary', frValue: 0.018, demand: 1, defaultPotions: ['F', 'R'] },
  { id: 'king-bee', name: 'King Bee', category: 'Pets', rarity: 'Legendary', frValue: 0.022, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'cerberus', name: 'Cerberus', category: 'Pets', rarity: 'Legendary', frValue: 0.02, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'kitsune', name: 'Kitsune', category: 'Pets', rarity: 'Legendary', frValue: 0.018, demand: 1, defaultPotions: ['F', 'R'] },
  { id: 'guardian-lion', name: 'Guardian Lion', category: 'Pets', rarity: 'Legendary', frValue: 0.018, demand: 1, defaultPotions: ['F', 'R'] },
  { id: 'peacock', name: 'Peacock', category: 'Pets', rarity: 'Legendary', frValue: 0.02, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'axolotl', name: 'Axolotl', category: 'Pets', rarity: 'Legendary', frValue: 0.022, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'winged-horse', name: 'Winged Horse', category: 'Pets', rarity: 'Legendary', frValue: 0.025, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'capricorn', name: 'Capricorn', category: 'Pets', rarity: 'Legendary', frValue: 0.035, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'fallow-deer', name: 'Fallow Deer', category: 'Pets', rarity: 'Legendary', frValue: 0.025, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'hawk', name: 'Hawk', category: 'Pets', rarity: 'Legendary', frValue: 0.02, demand: 1, defaultPotions: ['F', 'R'] },
  { id: 'golden-penguin', name: 'Golden Penguin', category: 'Pets', rarity: 'Legendary', frValue: 0.03, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'golden-rat', name: 'Golden Rat', category: 'Pets', rarity: 'Legendary', frValue: 0.03, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'ninja-monkey', name: 'Ninja Monkey', category: 'Pets', rarity: 'Legendary', frValue: 0.035, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'diamond-butterfly', name: 'Diamond Butterfly', category: 'Pets', rarity: 'Legendary', frValue: 0.72, demand: 3, defaultPotions: ['F', 'R'] },

  // ==================== ULTRA-RARES, RARES & CLASSIQUES ====================
  { id: 'llama', name: 'Llama', category: 'Pets', rarity: 'Ultra-Rare', frValue: 0.045, demand: 2, defaultPotions: ['R'] },
  { id: 'turkey', name: 'Turkey', category: 'Pets', rarity: 'Ultra-Rare', frValue: 0.045, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'platypus', name: 'Platypus', category: 'Pets', rarity: 'Ultra-Rare', frValue: 0.05, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'zombie-buffalo', name: 'Zombie Buffalo', category: 'Pets', rarity: 'Ultra-Rare', frValue: 0.055, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'ghost-bunny', name: 'Ghost Bunny', category: 'Pets', rarity: 'Ultra-Rare', frValue: 0.02, demand: 2, defaultPotions: [] },
  { id: 'frog', name: 'Frog', category: 'Pets', rarity: 'Ultra-Rare', frValue: 0.015, demand: 2, defaultPotions: ['N', 'R'] },
  { id: 'koala', name: 'Koala', category: 'Pets', rarity: 'Ultra-Rare', frValue: 0.015, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'ginger-cat', name: 'Ginger Cat', category: 'Pets', rarity: 'Ultra-Rare', frValue: 0.01, demand: 1, defaultPotions: [] },
  { id: 'penguin', name: 'Penguin', category: 'Pets', rarity: 'Ultra-Rare', frValue: 0.01, demand: 2, defaultPotions: [] },
  { id: 'starfish', name: 'Starfish', category: 'Pets', rarity: 'Ultra-Rare', frValue: 0.01, demand: 1, defaultPotions: [] },
  { id: 'bee', name: 'Bee', category: 'Pets', rarity: 'Ultra-Rare', frValue: 0.01, demand: 1, defaultPotions: [] },
  { id: 'red-panda', name: 'Red Panda', category: 'Pets', rarity: 'Ultra-Rare', frValue: 0.008, demand: 1, defaultPotions: [] },
  { id: 'shiba-inu', name: 'Shiba Inu', category: 'Pets', rarity: 'Ultra-Rare', frValue: 0.008, demand: 1, defaultPotions: [] },
  { id: 'brown-bear', name: 'Brown Bear', category: 'Pets', rarity: 'Rare', frValue: 0.065, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'polar-bear', name: 'Polar Bear', category: 'Pets', rarity: 'Rare', frValue: 0.055, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'pig', name: 'Pig', category: 'Pets', rarity: 'Rare', frValue: 0.075, demand: 3, defaultPotions: ['F', 'R'] },
  { id: 'reindeer', name: 'Reindeer', category: 'Pets', rarity: 'Rare', frValue: 0.03, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'swan', name: 'Swan', category: 'Pets', rarity: 'Rare', frValue: 0.04, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'australian-kelpie', name: 'Australian Kelpie', category: 'Pets', rarity: 'Rare', frValue: 0.01, demand: 1, defaultPotions: [] },
  { id: 'capybara', name: 'Capybara', category: 'Pets', rarity: 'Uncommon', frValue: 0.035, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'meerkat', name: 'Meerkat', category: 'Pets', rarity: 'Uncommon', frValue: 0.05, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'wild-boar', name: 'Wild Boar', category: 'Pets', rarity: 'Uncommon', frValue: 0.035, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'silly-duck', name: 'Silly Duck', category: 'Pets', rarity: 'Uncommon', frValue: 0.04, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'drake', name: 'Drake', category: 'Pets', rarity: 'Uncommon', frValue: 0.035, demand: 2, defaultPotions: ['F', 'R'] },
  { id: 'chicken', name: 'Chicken', category: 'Pets', rarity: 'Common', frValue: 0.045, demand: 3, defaultPotions: ['F', 'R'] }
];

// Ordre des raretés dans le Backpack
const RARITY_ORDER = {
  'Legendary': 1,
  'Ultra-Rare': 2,
  'Rare': 3,
  'Uncommon': 4,
  'Common': 5
};

// Ordre d'affichage des badges (NFR / MFR)
const DISPLAY_POTION_ORDER = ['N', 'M', 'F', 'R'];

// Ordre des boutons cliquables sur la carte (F R N M)
const BUTTON_POTION_ORDER = ['F', 'R', 'N', 'M'];

function formatCardPotions(pots) {
  const unique = [...new Set(pots)].filter(p => DISPLAY_POTION_ORDER.includes(p));
  let filtered = unique;
  if (unique.includes('N') && unique.includes('M')) {
    filtered = unique.filter(p => p !== 'M');
  }
  return filtered.sort((a, b) => DISPLAY_POTION_ORDER.indexOf(a) - DISPLAY_POTION_ORDER.indexOf(b));
}

function getPetImage(pet) {
  const item = typeof pet === 'string'
    ? PETS_DB.find(p => p.id === pet || p.name === pet)
    : pet;
  if (!item) return `https://amvgg.com/items/${encodeURIComponent(pet)}.webp`;
  return item.customImgUrl || `https://amvgg.com/items/${encodeURIComponent(item.name)}.webp`;
}

function getPetFallbackImage(pet) {
  const name = typeof pet === 'string' ? pet : pet.name;
  return `pets/${name}.webp`;
}

function renderDemandPips(demand) {
  return `<span class="demand-bars">${[1, 2, 3]
    .map(n => `<span class="demand-pip ${n <= demand ? 'filled' : ''}"></span>`)
    .join('')}</span>`;
}

function formatVal(num) {
  return Number(num.toFixed(3));
}

function calculateValue(baseFrValue, potions) {
  let val = baseFrValue;
  const hasF = potions.includes('F');
  const hasR = potions.includes('R');
  const hasN = potions.includes('N');
  const hasM = potions.includes('M');

  if (!hasF && !hasR) val *= 0.88;
  else if (hasF !== hasR) val *= 0.94;

  if (hasN) val *= 3.1;
  if (hasM) val *= 11.5;

  return formatVal(val);
}

let cardPotionsState = {};
PETS_DB.forEach(p => {
  cardPotionsState[p.id] = formatCardPotions(p.defaultPotions);
});

// Backpack vide par défaut
let backpack = JSON.parse(localStorage.getItem('adopt_bp_v3')) || [];

let currentCategory = 'Pets';
let currentRarity = 'all';
let pickerTarget = 'backpack';
let modalSelectedPotions = ['F', 'R'];
let tradeOffers = { you: [], them: [] };

function saveBackpack() {
  localStorage.setItem('adopt_bp_v3', JSON.stringify(backpack));
  updateGlobalStats();
}

function showToast(msg) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 2600);
}

// ==================== RENDU DES CARTES DE VALEURS ====================
function renderValues() {
  const grid = document.getElementById('values-grid');
  const query = document.getElementById('values-search').value.toLowerCase();
  grid.innerHTML = '';

  const filtered = PETS_DB.filter(pet => {
    const matchName = pet.name.toLowerCase().includes(query);
    const matchRarity = currentRarity === 'all' || pet.rarity === currentRarity;
    return matchName && matchRarity;
  });

  filtered.forEach(pet => {
    const activePots = formatCardPotions(cardPotionsState[pet.id]);
    const currentVal = calculateValue(pet.frValue, activePots);

    const card = document.createElement('div');
    card.className = 'val-card';
    card.innerHTML = `
      <button class="send-bp-btn" title="Ajouter au Backpack">+</button>
      <div class="val-card-top">
        <div class="val-img-box">
          <img src="${getPetImage(pet)}" alt="${pet.name}" onerror="this.onerror=null;this.src='${getPetFallbackImage(pet)}';">
          <div class="card-badges">
            ${activePots.map(p => `<span class="badge-dot badge-${p}">${p}</span>`).join('')}
          </div>
        </div>
        <div class="val-info">
          <h3>${pet.name}</h3>
          <div class="val-stat-row">
            <span class="val-stat-label">Value</span>
            <span class="val-number" id="val-${pet.id}">${currentVal}</span>
          </div>
          <div class="val-stat-row">
            <span class="val-stat-label">Demand</span>
            ${renderDemandPips(pet.demand)}
          </div>
        </div>
      </div>
      <div class="val-potions-bar">
        ${BUTTON_POTION_ORDER.map(pot => `
          <button class="pot-pill ${activePots.includes(pot) ? 'active' : ''}" data-pot="${pot}">
            ${pot}
          </button>
        `).join('')}
      </div>
    `;

    card.querySelectorAll('.pot-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        const pot = btn.dataset.pot;
        let list = [...cardPotionsState[pet.id]];
        if (list.includes(pot)) {
          list = list.filter(x => x !== pot);
        } else {
          if (pot === 'N') list = list.filter(x => x !== 'M');
          if (pot === 'M') list = list.filter(x => x !== 'N');
          list.push(pot);
        }
        cardPotionsState[pet.id] = formatCardPotions(list);
        renderValues();
        const numEl = document.getElementById(`val-${pet.id}`);
        if (numEl) {
          numEl.classList.add('bump');
          setTimeout(() => numEl.classList.remove('bump'), 220);
        }
      });
    });

    card.querySelector('.send-bp-btn').addEventListener('click', () => {
      addToBackpack(pet.id, [...activePots]);
    });

    grid.appendChild(card);
  });
}

// ==================== LOGIQUE D'EMPILEMENT & TRI DU BACKPACK ====================
function addToBackpack(petId, potions) {
  const cleanPots = formatCardPotions(potions);
  const key = JSON.stringify(cleanPots);

  const existing = backpack.find(
    item => item.petId === petId && JSON.stringify(formatCardPotions(item.potions)) === key
  );

  if (existing) {
    existing.count += 1;
  } else {
    backpack.push({ petId, potions: cleanPots, count: 1 });
  }

  const pet = PETS_DB.find(p => p.id === petId);
  saveBackpack();
  renderBackpack();
  showToast(`+1 ${pet.name} (${cleanPots.join('') || 'Normal'}) ajouté au Backpack.`);
}

function getSortedBackpackItems() {
  return backpack
    .map(item => ({ item, pet: PETS_DB.find(p => p.id === item.petId) }))
    .filter(entry => Boolean(entry.pet))
    .sort((a, b) => {
      const rankA = RARITY_ORDER[a.pet.rarity] ?? 99;
      const rankB = RARITY_ORDER[b.pet.rarity] ?? 99;
      if (rankA !== rankB) return rankA - rankB;

      const valA = calculateValue(a.pet.frValue, a.item.potions);
      const valB = calculateValue(b.pet.frValue, b.item.potions);
      if (valB !== valA) return valB - valA;

      return a.pet.name.localeCompare(b.pet.name);
    });
}

function renderBackpack() {
  const grid = document.getElementById('bp-grid');
  const search = document.getElementById('bp-search-input').value.toLowerCase();
  grid.innerHTML = '';

  const items = getSortedBackpackItems().filter(({ pet }) => {
    return pet.category === currentCategory && pet.name.toLowerCase().includes(search);
  });

  items.forEach(({ item, pet }) => {
    const orderedPots = formatCardPotions(item.potions);
    const slot = document.createElement('div');
    slot.className = 'bp-slot';
    slot.title = `${pet.name} (${pet.rarity}) — Clic: +1 | -: -1`;

    slot.innerHTML = `
      <span class="stack-count">x${item.count}</span>
      <button class="slot-remove" title="Retirer 1">-</button>
      <img src="${getPetImage(pet)}" alt="${pet.name}" onerror="this.onerror=null;this.src='${getPetFallbackImage(pet)}';">
      <div class="card-badges">
        ${orderedPots.map(p => `<span class="badge-dot badge-${p}">${p}</span>`).join('')}
      </div>
    `;

    slot.addEventListener('click', (e) => {
      if (e.target.classList.contains('slot-remove')) return;
      item.count += 1;
      saveBackpack();
      renderBackpack();
    });

    slot.querySelector('.slot-remove').addEventListener('click', () => {
      item.count -= 1;
      if (item.count <= 0) {
        backpack = backpack.filter(x => x !== item);
      }
      saveBackpack();
      renderBackpack();
    });

    grid.appendChild(slot);
  });

  const minSlots = Math.max(12, Math.ceil((items.length + 1) / 4) * 4);
  for (let i = items.length; i < minSlots; i++) {
    const empty = document.createElement('div');
    empty.className = 'bp-slot empty';
    grid.appendChild(empty);
  }
}

function updateGlobalStats() {
  let totalCount = 0;
  let totalVal = 0;

  backpack.forEach(item => {
    const pet = PETS_DB.find(p => p.id === item.petId);
    if (pet) {
      totalCount += item.count;
      totalVal += calculateValue(pet.frValue, item.potions) * item.count;
    }
  });

  document.getElementById('nav-count').textContent = totalCount;
  document.getElementById('total-inv-value').textContent = formatVal(totalVal);
}

// ==================== CALCULATEUR DE TRADE (STYLE ADOPT ME) ====================
function renderTrade() {
  const TOTAL_GRID_SLOTS = 9; // Grille 3x3

  ['you', 'them'].forEach(side => {
    const container = document.getElementById(`trade-${side}-grid`);
    container.innerHTML = '';
    let sum = 0;

    // 1) Pets déjà ajoutés
    tradeOffers[side].forEach((entry, idx) => {
      const pet = PETS_DB.find(p => p.id === entry.petId);
      if (!pet) return;

      const orderedPots = formatCardPotions(entry.potions);
      const itemVal = calculateValue(pet.frValue, orderedPots);
      sum += itemVal;

      const slot = document.createElement('div');
      slot.className = 'adopt-slot';
      slot.title = `${pet.name} (${itemVal}) — Cliquer pour retirer`;
      slot.innerHTML = `
        <span class="adopt-slot-badge">${itemVal}</span>
        <img src="${getPetImage(pet)}" alt="${pet.name}" onerror="this.onerror=null;this.src='${getPetFallbackImage(pet)}';">
        <div class="card-badges">
          ${orderedPots.map(p => `<span class="badge-dot badge-${p}">${p}</span>`).join('')}
        </div>
      `;
      slot.addEventListener('click', () => {
        tradeOffers[side].splice(idx, 1);
        renderTrade();
      });
      container.appendChild(slot);
    });

    // 2) Bouton vert "+" déplacé case par case juste après le dernier pet
    if (tradeOffers[side].length < TOTAL_GRID_SLOTS) {
      const plusSlot = document.createElement('button');
      plusSlot.type = 'button';
      plusSlot.className = 'adopt-slot add-plus';
      plusSlot.title = `Ajouter un pet à ${side.toUpperCase()}`;
      plusSlot.innerHTML = `<span class="adopt-plus-sign">+</span>`;
      plusSlot.addEventListener('click', () => openPicker(side));
      container.appendChild(plusSlot);
    }

    // 3) Cases vides restantes pour compléter le 3x3
    const usedSlots = container.children.length;
    for (let i = usedSlots; i < TOTAL_GRID_SLOTS; i++) {
      const empty = document.createElement('div');
      empty.className = 'adopt-slot empty';
      container.appendChild(empty);
    }

    document.getElementById(`offer-${side}-val`).textContent = formatVal(sum);
  });

  const youVal = parseFloat(document.getElementById('offer-you-val').textContent) || 0;
  const themVal = parseFloat(document.getElementById('offer-them-val').textContent) || 0;
  const diff = formatVal(themVal - youVal);

  const pill = document.getElementById('trade-verdict');
  const diffEl = document.getElementById('trade-diff');
  const meterFill = document.getElementById('trade-meter-fill');

  diffEl.textContent = `${diff >= 0 ? '+' : ''}${diff}`;

  const total = youVal + themVal;
  const pct = total === 0 ? 50 : Math.max(8, Math.min(92, (themVal / total) * 100));
  meterFill.style.width = `${pct}%`;

  pill.className = 'adopt-verdict-tag';
  meterFill.className = 'adopt-trade-meter-fill';

  if (diff < 0) {
    pill.textContent = 'LOSE';
    pill.classList.add('lose');
    meterFill.classList.add('lose');
  } else if (diff > 0) {
    pill.textContent = 'WIN';
    pill.classList.add('win');
    meterFill.classList.add('win');
  } else {
    pill.textContent = 'FAIR';
    pill.classList.add('even');
    meterFill.classList.add('win');
  }
}

// Échange YOU <-> THEM
function swapTradeSides() {
  const tempYou = [...tradeOffers.you];
  tradeOffers.you = [...tradeOffers.them];
  tradeOffers.them = tempYou;

  const swapBtn = document.getElementById('swap-trade-btn');
  swapBtn.classList.add('swapping');
  setTimeout(() => swapBtn.classList.remove('swapping'), 420);

  renderTrade();
  showToast('Offres YOU et THEM échangées.');
}

// ==================== MODALE DE SÉLECTION ====================
function openPicker(target) {
  pickerTarget = target;
  const modal = document.getElementById('picker-modal');
  const list = document.getElementById('modal-list');
  list.innerHTML = '';

  PETS_DB.forEach(pet => {
    const item = document.createElement('div');
    item.className = 'modal-item';
    item.innerHTML = `
      <img src="${getPetImage(pet)}" alt="${pet.name}" onerror="this.onerror=null;this.src='${getPetFallbackImage(pet)}';">
      <span>${pet.name}</span>
    `;
    item.addEventListener('click', () => {
      const pots = formatCardPotions(modalSelectedPotions);
      if (pickerTarget === 'backpack') {
        addToBackpack(pet.id, pots);
      } else {
        tradeOffers[pickerTarget].push({ petId: pet.id, potions: pots });
        renderTrade();
      }
      modal.classList.add('hidden');
    });
    list.appendChild(item);
  });

  modal.classList.remove('hidden');
}

// ==================== ÉVÉNEMENTS GLOBAUX ====================
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`view-${btn.dataset.view}`).classList.add('active');
  });
});

document.getElementById('values-search').addEventListener('input', renderValues);
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentRarity = btn.dataset.rarity;
    renderValues();
  });
});

document.getElementById('bp-search-input').addEventListener('input', renderBackpack);
document.querySelectorAll('.bp-cat-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.bp-cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCategory = btn.dataset.cat;
    renderBackpack();
  });
});

document.getElementById('bp-add-btn').addEventListener('click', () => openPicker('backpack'));
document.getElementById('swap-trade-btn').addEventListener('click', swapTradeSides);

document.getElementById('close-modal').addEventListener('click', () => {
  document.getElementById('picker-modal').classList.add('hidden');
});

document.querySelectorAll('.pot-toggle').forEach(btn => {
  if (modalSelectedPotions.includes(btn.dataset.pot)) btn.classList.add('active');
  btn.addEventListener('click', () => {
    const pot = btn.dataset.pot;
    if (modalSelectedPotions.includes(pot)) {
      modalSelectedPotions = modalSelectedPotions.filter(x => x !== pot);
    } else {
      if (pot === 'N') modalSelectedPotions = modalSelectedPotions.filter(x => x !== 'M');
      if (pot === 'M') modalSelectedPotions = modalSelectedPotions.filter(x => x !== 'N');
      modalSelectedPotions.push(pot);
      modalSelectedPotions = formatCardPotions(modalSelectedPotions);
    }
    document.querySelectorAll('.pot-toggle').forEach(b => {
      b.classList.toggle('active', modalSelectedPotions.includes(b.dataset.pot));
    });
  });
});

// Initialisation
renderValues();
renderBackpack();
renderTrade();
updateGlobalStats();
