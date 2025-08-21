
let pokemons = [];
let p1Score = 0;
let p2Score = 0;

// Step 1: pehle async function me list fetch karenge
async function loadPokemons() {
  try {
    let res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
    let data = await res.json();
    pokemons = data.results;
    console.log("All Pokemons List:", pokemons);
  } catch (err) {
    console.error("Error loading pokemons:", err);
  }
}
loadPokemons();

// Step 2: Fight button click
document.getElementById("fight").addEventListener("click", async () => {
  try {
    let random1 = Math.floor(Math.random() * pokemons.length);
    let random2 = Math.floor(Math.random() * pokemons.length);

    // dono detail fetch karna await ke sath
    let res1 = await fetch(pokemons[random1].url);
    let poke1 = await res1.json();

    let res2 = await fetch(pokemons[random2].url);
    let poke2 = await res2.json();

    // console log check
    console.log("Player1 Pokemon Object:", poke1);
    console.log("Player2 Pokemon Object:", poke2);

    

    // Winner check
    if (poke1.base_experience > poke2.base_experience) {
      p1Score++;
    } else if (poke2.base_experience > poke1.base_experience) {
      p2Score++;
    }

    // Update Scores
    document.querySelector("#p1_score").textContent = p1Score;
    document.querySelector("#p2_score").textContent = p2Score;
  } catch (err) {
    console.error("Error in fight:", err);
  }
});

// Step 3: Render Function
function renderPokemon(poke, index) {
  document.querySelectorAll("#img")[index].innerHTML =
    `<img src="${poke.sprites.front_default}" />`;

  document.querySelectorAll("#name")[index].textContent = poke.name;
  document.querySelectorAll("#experience")[index].textContent =
    `Exp: ${poke.base_experience}`;

  let abilitiesList = document.querySelectorAll("#abilities")[index];
  abilitiesList.innerHTML = "";
  poke.abilities.forEach((ab) => {
    let li = document.createElement("li");
    li.textContent = ab.ability.name;
    abilitiesList.appendChild(li);
  });
}
