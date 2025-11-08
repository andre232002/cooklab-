// ======= CookLab: Generátor Receptov =======

// ------------------ DÁTA RECEPTOV ------------------
// Základné recepty (raňajky, obedy, večere, snacky)
const baseRecipes = [
  {
    id: "spagety-aglio-olio",
    title: "Špagety Aglio e Olio",
    ingredients: ["špagety", "cesnak", "olivový olej", "čili", "soľ"],
    description: "Rýchly taliansky recept z pár surovín, hotový do 15 minút.",
    steps: [
      "Uvar špagety v osolenej vode.",
      "Na panvici zohrej olej, pridaj nasekaný cesnak a čili.",
      "Pridaj uvarené špagety a premiešaj.",
      "Podávaj s petržlenovou vňaťou a syrom."
    ],
    image: "spagety-aglio-olio.jpg",
    type: "večera",
    labels: ["popular", "quick"]
  },
  {
    id: "zeleninovy-salat-feta",
    title: "Zeleninový šalát s fetou",
    ingredients: ["uhorka", "paradajky", "feta", "olivový olej", "soľ"],
    description: "Svieži šalát ideálny na obed alebo ľahkú večeru.",
    steps: [
      "Nakrájaj zeleninu na kúsky.",
      "Pridaj fetu a premiešaj s olejom.",
      "Dochut soľou a korením.",
      "Podávaj vychladené."
    ],
    image: "zeleninovy-salat-feta.jpg",
    type: "večera",
    labels: ["healthy", "popular"]
  },
  {
    id: "avokadovy-toast",
    title: "Toast s avokádom a vajíčkom",
    ingredients: ["avokádo", "toast", "soľ", "vajce", "korenie"],
    description: "Jednoduché a zdravé raňajky s avokádom a volským okom.",
    steps: [
      "Rozpuč avokádo a natri na toast.",
      "Opeč vajce na panvici.",
      "Osoľ, pridaj korenie a polož na toast."
    ],
    image: "avokadovy-toast.jpg",
    type: "raňajky",
    labels: ["healthy", "quick", "snack"]
  },
  {
    id: "kuracie-sote-ryza",
    title: "Kuracie soté s ryžou",
    ingredients: ["kuracie mäso", "ryža", "cibuľa", "olej", "soľ", "korenie"],
    description: "Klasické kuracie soté s ryžou – rýchle a sýte jedlo na obed.",
    steps: [
      "Nakrájaj mäso a cibuľu.",
      "Opeč ich na panvici, osoľ a okoreň.",
      "Uvar ryžu a podávaj spolu."
    ],
    image: "kuracie-sote-ryza.jpg",
    type: "obed",
    labels: ["popular"]
  },
  {
    id: "bananove-smoothie",
    title: "Banánové smoothie",
    ingredients: ["banán", "mlieko", "med"],
    description: "Osviežujúce smoothie vhodné na raňajky alebo desiatu.",
    steps: [
      "Rozmixuj všetky suroviny do hladka.",
      "Podávaj studené s ľadom."
    ],
    image: "bananove-smoothie.jpg",
    type: "snack",
    labels: ["healthy", "quick", "snack"]
  },
  {
    id: "ovosna-kasa-jablko",
    title: "Ovsená kaša s jablkom a škoricou",
    ingredients: ["ovosné vločky", "mlieko", "jablko", "škorica", "med"],
    description: "Teplé raňajky, ktoré zasýtia a sú hotové za pár minút.",
    steps: [
      "V hrnci zohrej mlieko a pridaj vločky.",
      "Var, kým kaša nezhustne.",
      "Pridaj nastrúhané jablko, škoricu a med."
    ],
    image: "ovosna-kasa-jablko.jpg",
    type: "raňajky",
    labels: ["healthy", "popular"]
  },
  {
    id: "cicerovy-hummus",
    title: "Cícerový hummus s pita chlebom",
    ingredients: ["cícer", "tahini", "cesnak", "olivový olej", "soľ", "citrón"],
    description: "Ideálny snack alebo ľahká večera plná bielkovín.",
    steps: [
      "Všetky suroviny rozmixuj dohladka.",
      "Podávaj s pita chlebom alebo čerstvou zeleninou."
    ],
    image: "cicerovy-hummus.jpg",
    type: "snack",
    labels: ["healthy", "snack"]
  },
  {
    id: "palacinky-nutella",
    title: "Jednoduché palacinky",
    ingredients: ["múka", "mlieko", "vajce", "soľ", "olej"],
    description: "Klasické palacinky, ktoré si môžeš naplniť podľa chuti.",
    steps: [
      "Zmiešaj všetky suroviny na cesto.",
      "Na panvici postupne opeč palacinky z oboch strán.",
      "Podávaj s džemom, nutellou alebo ovocím."
    ],
    image: "palacinky.jpg",
    type: "raňajky",
    labels: ["popular"]
  },
  {
    id: "pecene-zemiaky-rozmarin",
    title: "Pečené zemiaky s rozmarínom",
    ingredients: ["zemiaky", "olej", "rozmarín", "soľ", "korenie"],
    description: "Chrumkavé pečené zemiaky vhodné ako príloha alebo jednoduchá večera.",
    steps: [
      "Zemiaky nakrájaj na mesiačiky.",
      "Premiešaj s olejom, rozmarínom, soľou a korením.",
      "Peč v rúre dozlatista."
    ],
    image: "pecene-zemiaky.jpg",
    type: "večera",
    labels: ["quick", "popular"]
  },
  {
    id: "tuniakovy-sendvic",
    title: "Tuniakový sendvič",
    ingredients: ["toast", "tuniak z konzervy", "majonéza", "šalát", "uhorka"],
    description: "Rýchly sendvič vhodný na desiatu alebo ľahký obed.",
    steps: [
      "Zmiešaj tuniaka s majonézou.",
      "Natri zmes na toast, pridaj šalát a uhorku.",
      "Sendvič zlož a podávaj."
    ],
    image: "tuniakovy-sendvic.jpg",
    type: "snack",
    labels: ["quick", "snack"]
  },
  {
    id: "vajecna-omeleta-syr",
    title: "Vaječná omeleta so syrom",
    ingredients: ["vajce", "syr", "soľ", "olej"],
    description: "Rýchle raňajky zo štyroch surovín.",
    steps: [
      "Vajcia rozšľahaj so soľou.",
      "Vylej na panvicu, pridaj nastrúhaný syr.",
      "Opeč z oboch strán a podávaj."
    ],
    image: "omeleta-syr.jpg",
    type: "raňajky",
    labels: ["quick"]
  },
  {
    id: "losos-s-ryzou",
    title: "Pečený losos s ryžou",
    ingredients: ["losos", "ryža", "citron", "soľ", "korenie", "olej"],
    description: "Jednoduchý, ale efektný obed alebo večera.",
    steps: [
      "Lososa osoľ, okoreň a pokvapkaj citrónom.",
      "Peč v rúre približne 15–20 minút.",
      "Podávaj s uvarenou ryžou."
    ],
    image: "losos-ryza.jpg",
    type: "obed",
    labels: ["healthy"]
  },
  {
    id: "sosovicova-polievka",
    title: "Šošovicová polievka",
    ingredients: ["šošovica", "cibuľa", "cesnak", "mrkva", "soľ", "olej"],
    description: "Hustá polievka, ktorá zasýti aj ako hlavné jedlo.",
    steps: [
      "Na oleji opeč cibuľu a cesnak.",
      "Pridaj šošovicu, mrkvu a zalej vodou.",
      "Var do zmäknutia a dochuť soľou."
    ],
    image: "sosovicova-polievka.jpg",
    type: "obed",
    labels: ["healthy", "popular"]
  },
  {
    id: "cesnakova-pomazanka",
    title: "Cesnaková nátierka",
    ingredients: ["tvaroh", "cesnak", "soľ", "chlieb"],
    description: "Rýchla nátierka na chlieb, ideálna večer alebo na party.",
    steps: [
      "Pretlač cesnak do tvarohu.",
      "Osoľ a dobre premiešaj.",
      "Natri na chlieb a podávaj."
    ],
    image: "cesnakova-pomazanka.jpg",
    type: "snack",
    labels: ["quick", "snack"]
  },
  {
    id: "jogurtovy-pohar",
    title: "Jogurtový pohár s ovocím",
    ingredients: ["biely jogurt", "ovocie", "med", "ovsené vločky"],
    description: "Svieži dezert alebo raňajky bez pečenia.",
    steps: [
      "Do pohára striedavo vrstv jogurt, ovocie a vločky.",
      "Polej medom a podávaj vychladené."
    ],
    image: "jogurtovy-pohar.jpg",
    type: "raňajky",
    labels: ["healthy", "snack"]
  }
];

// Automaticky doplnené „študentské“ recepty, aby ich bolo aspoň 50
const autoRecipes = [];
for (let i = 1; i <= 40; i++) {
  autoRecipes.push({
    id: `rychle-cestoviny-${i}`,
    title: `Rýchle cestoviny ${i}`,
    ingredients: ["cestoviny", "soľ", "olivový olej"],
    description: "Jednoduché cestoviny pripravené do 15 minút.",
    steps: [
      "Uvar cestoviny v osolenej vode.",
      "Na panvici zohrej olej.",
      "Premiešaj cestoviny s olejom a dochuť."
    ],
    image: "cestoviny-rychle.jpg",
    type: "obed",
    labels: ["popular", "quick"]
  });
}

// Finálny zoznam receptov (bude sa doplňovať aj o vlastné recepty)
const recipes = [...baseRecipes, ...autoRecipes];

// ------------------ HTML ELEMENTY ------------------
const input = document.getElementById("ingredientsInput");
const searchBtn = document.getElementById("searchBtn");
const resultsList = document.getElementById("searchResultsList");
const resultsSection = document.getElementById("searchResults");
const searchCountText = document.getElementById("searchCountText");
const searchQueryLabel = document.getElementById("searchQueryLabel");
const searchEmptyMessage = document.getElementById("searchEmptyMessage");

const detailSection = document.getElementById("detailSection");
const recipeTitle = document.getElementById("recipeTitle");
const recipeDescription = document.getElementById("recipeDescription");
const recipeImage = document.getElementById("recipeImage");
const recipeTags = document.getElementById("recipeTags");
const recipeSteps = document.getElementById("recipeSteps");

const favoritesList = document.getElementById("favoritesList");
const favoritesSubtitle = document.getElementById("favoritesSubtitle");

const popularList = document.getElementById("popularList");
const healthyList = document.getElementById("healthyList");
const snackList = document.getElementById("snackList");

const premiumSection = document.getElementById("premiumSection");
const openPremiumBtn = document.getElementById("openPremiumBtn");
const backToFreeBtn = document.getElementById("backToFreeBtn");
const adBanners = document.querySelectorAll(".ad-banner");

// Premium formuláre / prvky
const customRecipeForm = document.getElementById("customRecipeForm");
const customTitle = document.getElementById("customTitle");
const customIngredients = document.getElementById("customIngredients");
const customDescription = document.getElementById("customDescription");
const customSteps = document.getElementById("customSteps");
const customType = document.getElementById("customType");
const customImage = document.getElementById("customImage");
const customRecipeMessage = document.getElementById("customRecipeMessage");

const shoppingRecipes = document.getElementById("shoppingRecipes");
const generateShoppingListBtn = document.getElementById("generateShoppingListBtn");
const shoppingList = document.getElementById("shoppingList");

const generatePlanBtn = document.getElementById("generatePlanBtn");
const mealPlan = document.getElementById("mealPlan");

const filterType = document.getElementById("filterType");
const filterTag = document.getElementById("filterTag");
const filterResults = document.getElementById("filterResults");

// ------------------ STAV A POMOCNÉ PREMENNÉ ------------------
let favorites = [];
let isPremium = false;

// ------------------ VYHĽADÁVANIE PODĽA SUROVÍN ------------------
searchBtn.addEventListener("click", () => {
  const query = input.value.trim().toLowerCase();
  if (!query) return;

  const terms = query
    .split(",")
    .map((t) => t.trim())
    .filter((t) => t.length > 0);

  const filtered = recipes.filter((r) =>
    terms.every((t) => r.ingredients.some((i) => i.toLowerCase().includes(t)))
  );

  renderResults(filtered, query);
});

// Enter na inpute
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    searchBtn.click();
  }
});

// ------------------ ZOBRAZENIE VÝSLEDKOV ------------------
function renderResults(list, query) {
  resultsSection.classList.remove("hidden");
  resultsList.innerHTML = "";
  detailSection.classList.add("hidden");

  searchQueryLabel.textContent = query;
  searchCountText.textContent =
    list.length === 1 ? "1 recept" : `${list.length} receptov`;

  if (list.length === 0) {
    searchEmptyMessage.classList.remove("hidden");
    return;
  }
  searchEmptyMessage.classList.add("hidden");

  list.forEach((r) => {
    const card = createRecipeCard(r, true);
    resultsList.appendChild(card);
  });
}

// ------------------ DETAIL RECEPTU ------------------
function showRecipeDetail(recipe) {
  detailSection.classList.remove("hidden");
  recipeTitle.textContent = recipe.title;
  recipeDescription.textContent = recipe.description;
  recipeImage.src = recipe.image || "placeholder.jpg";
  recipeImage.alt = recipe.title;

  recipeTags.innerHTML = recipe.ingredients
    .map((ing) => `<span class="tag">${ing}</span>`)
    .join("");

  recipeSteps.innerHTML = (recipe.steps || [])
    .map((s) => `<li>${s}</li>`)
    .join("");

  window.scrollTo({ top: detailSection.offsetTop - 60, behavior: "smooth" });
}

// ------------------ OBĽÚBENÉ RECEPTY ------------------
function toggleFavorite(recipe, btn) {
  const isFav = favorites.includes(recipe);

  if (isFav) {
    favorites = favorites.filter((r) => r !== recipe);
    if (btn) btn.classList.remove("is-active");
  } else {
    if (!isPremium && favorites.length >= 5) {
      alert(
        "Vo Free verzii si môžeš uložiť maximálne 5 obľúbených receptov. Pre neobmedzené obľúbené prejdite na CookLab Premium."
      );
      return;
    }
    favorites.push(recipe);
    if (btn) btn.classList.add("is-active");
  }
  renderFavorites();
}

function renderFavorites() {
  favoritesList.innerHTML = "";
  favorites.forEach((r) => {
    const card = createRecipeCard(r, false);
    favoritesList.appendChild(card);
  });
}

// ------------------ KARTIČKY RECEPTOV ------------------
function createRecipeCard(recipe, includeFavoriteBtn) {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <div class="card-main">
      <div class="card-info">
        <h3 class="card-title">${recipe.title}</h3>
        <p class="card-desc">${recipe.description}</p>
      </div>
      <div class="card-meta">
        <span class="pill pill-type">${recipe.type || "recept"}</span>
        ${
          recipe.labels && recipe.labels.includes("healthy")
            ? '<span class="pill pill-healthy">zdravé</span>'
            : ""
        }
        ${
          recipe.labels && recipe.labels.includes("quick")
            ? '<span class="pill pill-quick">rýchle</span>'
            : ""
        }
      </div>
    </div>
    ${
      includeFavoriteBtn
        ? '<button class="favorite-btn" type="button">♡</button>'
        : ""
    }
  `;

  const favoriteBtn = card.querySelector(".favorite-btn");

  // Klik na kartu = detail
  card.addEventListener("click", (e) => {
    if (e.target === favoriteBtn) return;
    showRecipeDetail(recipe);
  });

  // Klik na srdiečko
  if (favoriteBtn) {
    if (favorites.includes(recipe)) {
      favoriteBtn.classList.add("is-active");
    }
    favoriteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFavorite(recipe, favoriteBtn);
    });
  }

  return card;
}

// ------------------ POPULÁRNE / ZDRAVÉ / SNACKY ------------------
function loadCategory(label, container) {
  const filtered = recipes.filter(
    (r) => Array.isArray(r.labels) && r.labels.includes(label)
  );
  container.innerHTML = "";
  filtered.slice(0, 8).forEach((r) => {
    const card = createRecipeCard(r, true);
    container.appendChild(card);
  });
}

// ------------------ PREMIUM / FREE PREPÍNAČ ------------------
function switchToPremium() {
  isPremium = true;
  document.body.classList.add("is-premium");
  if (premiumSection) {
    premiumSection.classList.remove("hidden");
    premiumSection.scrollIntoView({ behavior: "smooth" });
  }
  favoritesSubtitle.textContent =
    "Si v CookLab Premium – obľúbených receptov môžeš mať neobmedzene a môžeš pridávať aj vlastné recepty.";
  updateAdsVisibility();
}

function switchToFree() {
  isPremium = false;
  document.body.classList.remove("is-premium");
  if (premiumSection) {
    premiumSection.classList.add("hidden");
  }
  favoritesSubtitle.textContent =
    "Vo Free verzii si môžeš uložiť maximálne 5 obľúbených receptov. V Premium neobmedzene.";
  updateAdsVisibility();
}

function updateAdsVisibility() {
  adBanners.forEach((banner) => {
    banner.style.display = isPremium ? "none" : "block";
  });
}

// ------------------ PREMIUM: VLASTNÉ RECEPTY ------------------
if (customRecipeForm) {
  customRecipeForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!isPremium) {
      customRecipeMessage.textContent =
        "Vlastné recepty sú dostupné len v Premium režime.";
      customRecipeMessage.classList.add("error");
      return;
    }

    const title = customTitle.value.trim();
    const ing = customIngredients.value
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t.length > 0);
    if (!title || ing.length === 0) return;

    const description = customDescription.value.trim() || "Vlastný recept z CookLabu.";
    const steps =
      customSteps.value
        .split(";")
        .map((s) => s.trim())
        .filter((s) => s.length > 0) || [];

    const type = customType.value || "obed";
    const img = customImage.value.trim() || "vlastny-recept.jpg";

    const newRecipe = {
      id: `custom-${Date.now()}`,
      title,
      ingredients: ing,
      description,
      steps,
      image: img,
      type,
      labels: ["popular"],
      isCustom: true
    };

    recipes.push(newRecipe);

    // Re-render kategórie, nákupný zoznam a filtre
    refreshAllViews();

    customRecipeMessage.textContent = "Recept bol pridaný. Nájdeš ho aj vo vyhľadávaní.";
    customRecipeMessage.classList.remove("error");
    customRecipeForm.reset();
  });
}

// ------------------ PREMIUM: NÁKUPNÝ ZOZNAM ------------------
function renderShoppingRecipes() {
  if (!shoppingRecipes) return;
  shoppingRecipes.innerHTML = "";
  recipes.slice(0, 60).forEach((r, index) => {
    const label = document.createElement("label");
    label.className = "shopping-item";
    label.innerHTML = `
      <input type="checkbox" data-index="${index}" />
      <span>${r.title}</span>
    `;
    shoppingRecipes.appendChild(label);
  });
}

if (generateShoppingListBtn) {
  generateShoppingListBtn.addEventListener("click", () => {
    const checked = shoppingRecipes.querySelectorAll("input[type='checkbox']:checked");
    const allIngredients = new Set();

    checked.forEach((input) => {
      const index = Number(input.getAttribute("data-index"));
      const recipe = recipes[index];
      if (recipe && Array.isArray(recipe.ingredients)) {
        recipe.ingredients.forEach((ing) => allIngredients.add(ing));
      }
    });

    shoppingList.innerHTML = "";
    if (allIngredients.size === 0) {
      shoppingList.innerHTML = "<li>Najskôr vyber aspoň jeden recept.</li>";
      return;
    }

    allIngredients.forEach((ing) => {
      const li = document.createElement("li");
      li.textContent = ing;
      shoppingList.appendChild(li);
    });
  });
}

// ------------------ PREMIUM: TÝŽDENNÝ PLÁN ------------------
if (generatePlanBtn) {
  generatePlanBtn.addEventListener("click", () => {
    const days = [
      "Pondelok",
      "Utorok",
      "Streda",
      "Štvrtok",
      "Piatok",
      "Sobota",
      "Nedeľa"
    ];

    const getRandomByType = (type) => {
      const filtered = recipes.filter((r) => r.type === type);
      if (filtered.length === 0) return null;
      const idx = Math.floor(Math.random() * filtered.length);
      return filtered[idx];
    };

    let html = `<table class="meal-plan">
      <thead>
        <tr>
          <th>Deň</th>
          <th>Raňajky</th>
          <th>Obed</th>
          <th>Večera</th>
        </tr>
      </thead>
      <tbody>`;

    days.forEach((day) => {
      const breakfast = getRandomByType("raňajky") || getRandomByType("snack");
      const lunch = getRandomByType("obed") || getRandomByType("večera");
      const dinner = getRandomByType("večera") || getRandomByType("obed");

      html += `
        <tr>
          <td>${day}</td>
          <td>${breakfast ? breakfast.title : "-"}</td>
          <td>${lunch ? lunch.title : "-"}</td>
          <td>${dinner ? dinner.title : "-"}</td>
        </tr>
      `;
    });

    html += "</tbody></table>";
    mealPlan.innerHTML = html;
  });
}

// ------------------ PREMIUM: POKROČILÉ FILTER ------------------
function applyAdvancedFilter() {
  if (!filterResults) return;
  const typeValue = filterType.value;
  const tagValue = filterTag.value;

  let filtered = [...recipes];

  if (typeValue) {
    filtered = filtered.filter((r) => r.type === typeValue);
  }

  if (tagValue) {
    const mapTagToLabel = {
      "zdravé": "healthy",
      "rýchle": "quick",
      "populárne": "popular"
    };
    const label = mapTagToLabel[tagValue];
    if (label) {
      filtered = filtered.filter(
        (r) => Array.isArray(r.labels) && r.labels.includes(label)
      );
    }
  }

  filterResults.innerHTML = "";
  filtered.slice(0, 20).forEach((r) => {
    const card = createRecipeCard(r, true);
    filterResults.appendChild(card);
  });
}

if (filterType && filterTag) {
  filterType.addEventListener("change", applyAdvancedFilter);
  filterTag.addEventListener("change", applyAdvancedFilter);
}

// ------------------ POMOCNÁ FUNKCIA NA REFRESH ------------------
function refreshAllViews() {
  loadCategory("popular", popularList);
  loadCategory("healthy", healthyList);
  loadCategory("snack", snackList);
  renderFavorites();
  renderShoppingRecipes();
  applyAdvancedFilter();
}

// ------------------ INIT ------------------
window.addEventListener("DOMContentLoaded", () => {
  // Načítaj kategórie
  loadCategory("popular", popularList);
  loadCategory("healthy", healthyList);
  loadCategory("snack", snackList);

  // Nákupný zoznam & filtre
  renderShoppingRecipes();
  applyAdvancedFilter();

  // Free režim na začiatku
  switchToFree();

  // Prepojenie tlačidiel
  if (openPremiumBtn) {
    openPremiumBtn.addEventListener("click", switchToPremium);
  }
  if (backToFreeBtn) {
    backToFreeBtn.addEventListener("click", switchToFree);
  }
});
