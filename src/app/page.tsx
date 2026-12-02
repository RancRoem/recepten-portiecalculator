"use client";

import { type CSSProperties, type FormEvent, useState } from "react";

type Ingredient = {
  id: string;
  name: string;
  quantity: number;
  unit: string;
};

type Recipe = {
  id: string;
  name: string;
  description: string;
  category: string;
  time: number;
  servings: number;
  image: string;
  ingredients: Ingredient[];
};

const starterRecipes: Recipe[] = [
  {
    id: "truffle-risotto",
    name: "Truffelrisotto",
    description: "Romig, geurig en precies goed voor een lange avond aan tafel.",
    category: "Italiaans · hoofdgerecht",
    time: 35,
    servings: 4,
    image:
      "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=1400&q=85",
    ingredients: [
      { id: "rice", name: "Risottorijst", quantity: 320, unit: "gram" },
      { id: "mushrooms", name: "Gemengde paddenstoelen", quantity: 250, unit: "gram" },
      { id: "stock", name: "Groentebouillon", quantity: 900, unit: "ml" },
      { id: "wine", name: "Droge witte wijn", quantity: 120, unit: "ml" },
      { id: "parmesan", name: "Parmezaanse kaas", quantity: 80, unit: "gram" },
      { id: "shallots", name: "Sjalotten", quantity: 2, unit: "stuks" },
      { id: "butter", name: "Roomboter", quantity: 40, unit: "gram" },
      { id: "truffle-oil", name: "Truffelolie", quantity: 2, unit: "el" },
    ],
  },
  {
    id: "tiramisu",
    name: "Verse tiramisu",
    description: "Luchtige mascarpone, sterke espresso en een vleugje cacao.",
    category: "Italiaans · dessert",
    time: 25,
    servings: 4,
    image:
      "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=1400&q=85",
    ingredients: [
      { id: "ladyfingers", name: "Lange vingers", quantity: 200, unit: "gram" },
      { id: "mascarpone", name: "Mascarpone", quantity: 250, unit: "gram" },
      { id: "espresso", name: "Espresso", quantity: 180, unit: "ml" },
      { id: "eggs", name: "Eieren", quantity: 3, unit: "stuks" },
      { id: "sugar", name: "Fijne suiker", quantity: 75, unit: "gram" },
      { id: "cocoa", name: "Cacaopoeder", quantity: 10, unit: "gram" },
      { id: "amaretto", name: "Amaretto", quantity: 30, unit: "ml" },
    ],
  },
  {
    id: "slow-salmon",
    name: "Langzaam gegaarde zalm",
    description: "Zachte zalm met groene asperges en frisse citroen-dilleolie.",
    category: "Seizoensfavoriet · hoofdgerecht",
    time: 45,
    servings: 4,
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1400&q=85",
    ingredients: [
      { id: "salmon", name: "Zalmfilet", quantity: 600, unit: "gram" },
      { id: "potatoes", name: "Krieltjes", quantity: 700, unit: "gram" },
      { id: "asparagus", name: "Groene asperges", quantity: 300, unit: "gram" },
      { id: "lemon", name: "Citroen", quantity: 1, unit: "stuks" },
      { id: "dill", name: "Verse dille", quantity: 10, unit: "gram" },
      { id: "olive-oil", name: "Olijfolie", quantity: 2, unit: "el" },
    ],
  },
];

const unitOptions = ["gram", "ml", "stuks", "el", "tl", "snufjes"];
const numberFormatter = new Intl.NumberFormat("nl-NL", {
  maximumFractionDigits: 1,
});

function formatQuantity(quantity: number, unit: string) {
  let amount = quantity;
  let displayUnit = unit;

  if (unit === "gram" && quantity >= 1000) {
    amount = quantity / 1000;
    displayUnit = "kg";
  } else if (unit === "ml" && quantity >= 1000) {
    amount = quantity / 1000;
    displayUnit = "l";
  }

  const rounded =
    (displayUnit === "gram" || displayUnit === "ml") && amount >= 100
      ? Math.round(amount)
      : Math.round(amount * 10) / 10;

  return `${numberFormatter.format(rounded)} ${displayUnit}`;
}

function recipePhoto(image: string) {
  return {
    backgroundImage: `linear-gradient(180deg, rgba(28, 31, 24, 0.02) 28%, rgba(28, 31, 24, 0.72) 100%), url("${image}")`,
  };
}

export default function Home() {
  const [recipes, setRecipes] = useState(starterRecipes);
  const [activeRecipe, setActiveRecipe] = useState(starterRecipes[0]);
  const [servings, setServings] = useState(starterRecipes[0].servings);
  const [checkedIngredients, setCheckedIngredients] = useState<Set<string>>(
    new Set(),
  );
  const [showRecipeForm, setShowRecipeForm] = useState(false);
  const [draftName, setDraftName] = useState("");
  const [draftServings, setDraftServings] = useState("4");
  const [draftIngredients, setDraftIngredients] = useState([
    { id: "draft-1", name: "", quantity: "", unit: "gram" },
  ]);
  const [copyMessage, setCopyMessage] = useState("");

  const remainingIngredients = activeRecipe.ingredients.filter(
    (ingredient) => !checkedIngredients.has(`${activeRecipe.id}:${ingredient.id}`),
  );

  function selectRecipe(recipe: Recipe) {
    setActiveRecipe(recipe);
    setServings(recipe.servings);
    setCopyMessage("");
  }

  function changeServings(nextServings: number) {
    setServings(Math.min(20, Math.max(1, nextServings)));
  }

  function toggleIngredient(ingredientId: string) {
    const key = `${activeRecipe.id}:${ingredientId}`;
    setCheckedIngredients((current) => {
      const next = new Set(current);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  }

  function updateDraftIngredient(
    id: string,
    field: "name" | "quantity" | "unit",
    value: string,
  ) {
    setDraftIngredients((current) =>
      current.map((ingredient) =>
        ingredient.id === id ? { ...ingredient, [field]: value } : ingredient,
      ),
    );
  }

  function addDraftIngredient() {
    setDraftIngredients((current) => [
      ...current,
      {
        id: `draft-${Date.now()}-${current.length}`,
        name: "",
        quantity: "",
        unit: "gram",
      },
    ]);
  }

  function removeDraftIngredient(id: string) {
    setDraftIngredients((current) =>
      current.length > 1
        ? current.filter((ingredient) => ingredient.id !== id)
        : current,
    );
  }

  function saveRecipe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const servingsCount = Number(draftServings);
    const ingredients = draftIngredients
      .filter((ingredient) => ingredient.name.trim())
      .map((ingredient, index) => ({
        id: `ingredient-${Date.now()}-${index}`,
        name: ingredient.name.trim(),
        quantity: Number(ingredient.quantity),
        unit: ingredient.unit,
      }));

    if (!draftName.trim() || !Number.isInteger(servingsCount) || ingredients.length === 0) {
      return;
    }

    const newRecipe: Recipe = {
      id: `recipe-${Date.now()}`,
      name: draftName.trim(),
      description: "Een eigen recept, helemaal op jouw smaak afgestemd.",
      category: "Jouw recept",
      time: 30,
      servings: servingsCount,
      image:
        "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1400&q=85",
      ingredients,
    };

    setRecipes((current) => [...current, newRecipe]);
    setActiveRecipe(newRecipe);
    setServings(servingsCount);
    setCheckedIngredients(new Set());
    setDraftName("");
    setDraftServings("4");
    setDraftIngredients([
      { id: `draft-${Date.now()}`, name: "", quantity: "", unit: "gram" },
    ]);
    setShowRecipeForm(false);
    setCopyMessage("");
  }

  async function copyShoppingList() {
    if (remainingIngredients.length === 0) {
      setCopyMessage("Alles staat al op je aanrecht. Niets te kopiëren.");
      return;
    }

    const list = [
      `${activeRecipe.name} · ${servings} personen`,
      ...remainingIngredients.map(
        (ingredient) =>
          `• ${ingredient.name} — ${formatQuantity(
            (ingredient.quantity * servings) / activeRecipe.servings,
            ingredient.unit,
          )}`,
      ),
    ].join("\n");

    try {
      await navigator.clipboard.writeText(list);
      setCopyMessage("Je boodschappenlijst staat klaar op je klembord.");
    } catch {
      setCopyMessage(
        "Kopiëren is niet gelukt. Controleer de klembordtoegang van je browser.",
      );
    }
  }

  return (
    <main className="page-shell">
      <header className="site-header">
        <a className="brand" href="#" aria-label="Recepten & Portiecalculator, beginpagina">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none">
              <path d="M8 14.5h15a0 0 0 0 1 0 0v5.1a7.5 7.5 0 0 1-7.5 7.5h0A7.5 7.5 0 0 1 8 19.6v-5.1Z" />
              <path d="M10.5 11.5c0-1.6 1.4-1.6 1.4-3.2M16 11.5c0-1.6 1.4-1.6 1.4-3.2M21.5 11.5c0-1.6 1.4-1.6 1.4-3.2M23 17h5" />
            </svg>
          </span>
          <span className="brand-name">
            aan tafel<span>.</span>
          </span>
        </a>
        <div className="header-note">
          <span className="header-dot" />
          Koken op gevoel. Rekenen op ons.
        </div>
      </header>

      <section className="intro-section">
        <div className="intro-copy">
          <span className="eyebrow">
            <span className="eyebrow-line" />
            Jouw recepten, op maat
          </span>
          <h1>
            Goed eten,
            <br />
            <em>precies genoeg.</em>
          </h1>
          <p>
            Een etentje voor twee of een tafel vol vrienden? Schuif de porties
            mee en laat de ingrediënten het werk doen.
          </p>
        </div>
        <div className="intro-aside" aria-hidden="true">
          <span className="aside-sparkle">✳</span>
          <span>Van eerste snuf<br />tot laatste hap.</span>
        </div>
      </section>

      <section className="recipe-section" aria-labelledby="recipes-heading">
        <div className="section-heading">
          <div>
            <span className="section-kicker">01 — Kies iets lekkers</span>
            <h2 id="recipes-heading">Wat staat er op tafel?</h2>
          </div>
          <span className="recipe-count">
            {recipes.length} recepten <span aria-hidden="true">↗</span>
          </span>
        </div>

        <div className="recipe-grid">
          {recipes.map((recipe, index) => (
            <button
              className={`recipe-card ${activeRecipe.id === recipe.id ? "is-selected" : ""}`}
              key={recipe.id}
              onClick={() => selectRecipe(recipe)}
              type="button"
              aria-pressed={activeRecipe.id === recipe.id}
            >
              <span className="recipe-card-photo" style={recipePhoto(recipe.image)} />
              <span className="recipe-card-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="recipe-card-copy">
                <span className="recipe-card-category">{recipe.category}</span>
                <span className="recipe-card-title">{recipe.name}</span>
              </span>
              <span className="recipe-card-check" aria-hidden="true">
                ✓
              </span>
            </button>
          ))}
          <button
            className={`add-recipe-card ${showRecipeForm ? "is-open" : ""}`}
            onClick={() => setShowRecipeForm((current) => !current)}
            type="button"
            aria-expanded={showRecipeForm}
            aria-controls="recipe-form"
          >
            <span className="add-recipe-icon">{showRecipeForm ? "−" : "+"}</span>
            <span>{showRecipeForm ? "Sluiten" : "Eigen recept"}</span>
            <span className="add-recipe-hint">Voeg je favoriet toe</span>
          </button>
        </div>

        {showRecipeForm && (
          <form className="recipe-form" id="recipe-form" onSubmit={saveRecipe}>
            <div className="form-heading">
              <div>
                <span className="section-kicker">Van jouw keuken</span>
                <h3>Een recept om te bewaren</h3>
              </div>
              <p>Vul de basis in; de portiecalculator doet de rest.</p>
            </div>
            <div className="form-basics">
              <label className="field">
                <span>Recepttitel</span>
                <input
                  autoComplete="off"
                  onChange={(event) => setDraftName(event.target.value)}
                  placeholder="Bijv. oma's appeltaart"
                  required
                  value={draftName}
                />
              </label>
              <label className="field servings-field">
                <span>Standaard personen</span>
                <input
                  max="20"
                  min="1"
                  onChange={(event) => setDraftServings(event.target.value)}
                  required
                  step="1"
                  type="number"
                  value={draftServings}
                />
              </label>
            </div>
            <div className="draft-list-heading">
              <span>Ingrediënten</span>
              <span>Hoeveelheid · eenheid</span>
            </div>
            <div className="draft-ingredients">
              {draftIngredients.map((ingredient) => (
                <div className="draft-row" key={ingredient.id}>
                  <input
                    aria-label="Ingrediëntnaam"
                    onChange={(event) =>
                      updateDraftIngredient(ingredient.id, "name", event.target.value)
                    }
                    placeholder="Bijv. bloem"
                    required={draftIngredients.length === 1}
                    value={ingredient.name}
                  />
                  <input
                    aria-label="Hoeveelheid"
                    min="0.1"
                    onChange={(event) =>
                      updateDraftIngredient(ingredient.id, "quantity", event.target.value)
                    }
                    placeholder="250"
                    required={Boolean(ingredient.name.trim())}
                    step="any"
                    type="number"
                    value={ingredient.quantity}
                  />
                  <select
                    aria-label="Eenheid"
                    onChange={(event) =>
                      updateDraftIngredient(ingredient.id, "unit", event.target.value)
                    }
                    value={ingredient.unit}
                  >
                    {unitOptions.map((unit) => (
                      <option key={unit} value={unit}>
                        {unit}
                      </option>
                    ))}
                  </select>
                  <button
                    aria-label="Verwijder ingrediënt"
                    className="remove-ingredient"
                    disabled={draftIngredients.length === 1}
                    onClick={() => removeDraftIngredient(ingredient.id)}
                    type="button"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
            <div className="form-actions">
              <button className="text-button" onClick={addDraftIngredient} type="button">
                <span aria-hidden="true">+</span> Ingrediënt toevoegen
              </button>
              <button className="primary-button save-button" type="submit">
                Recept toevoegen <span aria-hidden="true">↗</span>
              </button>
            </div>
          </form>
        )}
      </section>

      <section className="workspace" aria-label="Porties en ingrediënten">
        <article className="featured-recipe">
          <div className="featured-photo" style={recipePhoto(activeRecipe.image)}>
            <span className="photo-tag">
              <span className="photo-tag-dot" />
              Uit de keuken
            </span>
            <div className="featured-copy">
              <span className="featured-category">{activeRecipe.category}</span>
              <h2>{activeRecipe.name}</h2>
              <p>{activeRecipe.description}</p>
              <div className="featured-meta">
                <span>
                  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <circle cx="10" cy="10" r="7.5" />
                    <path d="M10 5.5v4.8l3.2 1.9" />
                  </svg>
                  {activeRecipe.time} min
                </span>
                <i />
                <span>
                  {activeRecipe.ingredients.length} ingrediënten
                </span>
              </div>
            </div>
          </div>
          <div className="servings-card">
            <div className="servings-copy">
              <span className="section-kicker">Maak precies genoeg</span>
              <h3>Voor hoeveel mensen?</h3>
              <p>Alle hoeveelheden passen zich vanzelf aan.</p>
            </div>
            <div className="servings-control">
              <button
                aria-label="Eén persoon minder"
                className="stepper-button"
                disabled={servings <= 1}
                onClick={() => changeServings(servings - 1)}
                type="button"
              >
                −
              </button>
              <span className="servings-value" aria-live="polite">
                <strong>{servings}</strong>
                <span>{servings === 1 ? "persoon" : "personen"}</span>
              </span>
              <button
                aria-label="Eén persoon meer"
                className="stepper-button"
                disabled={servings >= 20}
                onClick={() => changeServings(servings + 1)}
                type="button"
              >
                +
              </button>
            </div>
            <input
              aria-label="Aantal personen, van 1 tot 20"
              className="servings-range"
              max="20"
              min="1"
              onChange={(event) => changeServings(Number(event.target.value))}
              style={{ "--range-progress": `${((servings - 1) / 19) * 100}%` } as CSSProperties}
              type="range"
              value={servings}
            />
            <div className="range-labels">
              <span>1 persoon</span>
              <span>20 personen</span>
            </div>
          </div>
        </article>

        <section className="ingredients-panel" aria-labelledby="ingredients-heading">
          <div className="ingredients-heading">
            <div>
              <span className="section-kicker">02 — Alles op een rij</span>
              <h2 id="ingredients-heading">Op je boodschappenlijst</h2>
            </div>
            <span className="ingredient-total">
              {remainingIngredients.length}
              <span> nodig</span>
            </span>
          </div>
          <p className="ingredients-subtitle">
            Vink aan wat je al hebt. De rest nemen we mee.
          </p>
          <div className="ingredients-list">
            {activeRecipe.ingredients.map((ingredient) => {
              const isChecked = checkedIngredients.has(
                `${activeRecipe.id}:${ingredient.id}`,
              );
              const amount = (ingredient.quantity * servings) / activeRecipe.servings;

              return (
                <label
                  className={`ingredient-row ${isChecked ? "is-checked" : ""}`}
                  key={ingredient.id}
                >
                  <input
                    checked={isChecked}
                    onChange={() => toggleIngredient(ingredient.id)}
                    type="checkbox"
                  />
                  <span className="custom-checkbox" aria-hidden="true">
                    <svg viewBox="0 0 16 16" fill="none">
                      <path d="m3.5 8.3 3 3 6-6.5" />
                    </svg>
                  </span>
                  <span className="ingredient-name">{ingredient.name}</span>
                  <span className="ingredient-amount">
                    {formatQuantity(amount, ingredient.unit)}
                  </span>
                </label>
              );
            })}
          </div>
          <div className="shopping-footer">
            <div className="shopping-note" aria-live="polite">
              <span className="shopping-note-icon" aria-hidden="true">
                {remainingIngredients.length === 0 ? "✓" : "✳"}
              </span>
              <span>
                {remainingIngredients.length === 0
                  ? "Je hebt alles al in huis."
                  : `${remainingIngredients.length} ${
                      remainingIngredients.length === 1
                        ? "ingrediënt"
                        : "ingrediënten"
                    } nog te halen`}
              </span>
            </div>
            <button
              className="primary-button copy-button"
              disabled={remainingIngredients.length === 0}
              onClick={copyShoppingList}
              type="button"
            >
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <rect x="7" y="6" width="9" height="11" rx="1.5" />
                <path d="M12.5 6V4.5A1.5 1.5 0 0 0 11 3H5.5A1.5 1.5 0 0 0 4 4.5v8A1.5 1.5 0 0 0 5.5 14H7" />
              </svg>
              Kopieer lijstje
              <span aria-hidden="true">↗</span>
            </button>
          </div>
          <p className="copy-message" aria-live="polite">
            {copyMessage}
          </p>
        </section>
      </section>

      <footer className="site-footer">
        <a className="footer-brand" href="#" aria-label="Aan tafel">
          aan tafel<span>.</span>
        </a>
        <span className="footer-credit">
          Ontworpen door{" "}
          <a href="https://sybjefolio.nl" rel="noreferrer" target="_blank">
            SER-Roemer
          </a>{" "}
          ·{" "}
          <a href="https://sybjefolio.nl" rel="noreferrer" target="_blank">
            sybjefolio.nl
          </a>
        </span>
        <span className="footer-note">Met aandacht gemaakt, voor aan tafel.</span>
      </footer>
    </main>
  );
}
