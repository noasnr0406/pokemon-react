async function loadPokemon() {
  const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=12");
  const data = await res.json();
  const pokedex = document.getElementById("pokedex");
  pokedex.innerHTML = "";

  data.results.forEach((p, index) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png" alt="${p.name}">
      <p>${p.name}</p>
    `;
    pokedex.appendChild(card);
  });
}

loadPokemon();