/**
 * REPASO CLASE 9 – Fetch + Promesas + async/await + Librerías
 * ------------------------------------------------------------
 * EJEMPLO 1 – PokeAPI      → cadena de promesas: .then() / .catch() / .finally()
 * EJEMPLO 2 – Rick & Morty → async / await + try / catch / finally
 *
 * Librerías: SweetAlert2 · Toastify
 */


// =============================================================================
// EJEMPLO 1 – PokeAPI: 10 Pokémon
// Estilo: fetch + .then() / .catch() / .finally()
// =============================================================================


let btnPokemon = document.getElementById("btnPokemon");
let cargandoPokemon = document.getElementById("cargando-pokemon");
let cardsPokemon = document.getElementById("cards-pokemon");
let errorPokemon = document.getElementById("error-pokemon");

function cargarPokemon() {

  cargandoPokemon.style.display = "block";
  errorPokemon.style.display = "none";
  cardsPokemon.innerHTML = "";
  cardsPokemon.textContent = "";


  let ids = [];
  while (ids.length < 10){
    let id = Math.floor(Math.random() * 1000) + 1;
    if (!ids.includes(id)) {
      ids.push(id);
    }
  }

  let promesas = ids.map(id => {
    return fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
      .then(function (response) {
        if (!response.ok) {
          throw new Error(`La pokemon API respondió con un error: ${response.status}`);
        }
        return response.json();
      });
  });

  Promise.all(promesas)

  .then(function (pokemones) {
    pokemones.forEach(function (poke) {
      let imgSrc = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/" + poke.id + ".png";
    crearCardPokemon(poke.name, imgSrc);
    });
    console.log("10 pokemones cargados correctamente");
})
.catch(function (err){
  errorPokemon.textContent = "Error: " +  err.message;
  errorPokemon.style.display = "block";
})

.finally(function () {
  cargandoPokemon.style.display = "none";
  console.log("Proceso de carga de pokemones finalizado");
});

}

function crearCardPokemon(nombre, imgSrc) {
  let card = document.createElement("div");
  card.className = "pokemon-card";
  card.innerHTML = `
    <img src="${imgSrc}" alt="${nombre}">
    <h3>${nombre}</h3>
  `;

  card.addEventListener("click", function () {
    Swal.fire({
  title: "Nombre de pokemon",
  text: "Esto es un pokemon llamado " + nombre,
  icon: "error",
  confirmButtonText: "¡Genial!"
});
  });
  cardsPokemon.appendChild(card);
}

btnPokemon.addEventListener("click", cargarPokemon);



// =============================================================================
// EJEMPLO 2 – Rick & Morty: buscar personaje por ID
// Estilo: async / await + try / catch / finally
// =============================================================================


let btnRick = document.getElementById("btnRick");

// let inputRick = document.getElementById("input-rick");

let inputRick = document.getElementById("inputRick");
let cardRick = document.getElementById("card-rick");
let errorRick = document.getElementById("error-rick");

async function cargarPersonaje() {

  try{

    errorRick.style.display = "none";
    errorRick.textContent = "";
    cardRick.innerHTML = "";
    cardRick.textContent = "";

    let id = parseInt(  inputRick.value.trim() );
    if (isNaN(id) || id < 1 || id > 826) {
      throw new Error("Por favor ingresa un ID válido entre 1 y 826");
    }

    let response = await fetch(`https://rickandmortyapi.com/api/character/` + id);
    if(!response.ok) {
      throw new Error(`El personaje no se encontro: ${response.status}`);
    }

    let personaje = await response.json();

    console.log("Personaje cargado correctamente:", personaje);

    crearCardPersonaje(personaje);
      Toastify({

text: "Se va a generar una card del personaje " + personaje.name,

duration: 3000,
gravity: "top", 
position: "right",
backgroundColor: "linear-gradient(to right, #00b09b, #96c93d)",


}).showToast();


  }
  catch(err){
    errorRick.textContent = "Error: " + err.message;
    errorRick.style.display = "block";
  }
  finally {
    console.log("Proceso de búsqueda de personaje finalizado");
  }

}

function crearCardPersonaje(personaje) {


  let card = document.createElement("div");
  card.className = "rick-card";
  card.innerHTML = 
  `<img src="${personaje.image}" alt="${personaje.name}">
    <div class="rick-info">
      <h3>${personaje.name}</h3>
      <p><strong>Especie:</strong> ${personaje.species}</p>
      <p><strong>Género:</strong> ${personaje.gender}</p>
      <p><strong>Estado:</strong> ${personaje.status}</p> 
    </div>
  `;
  cardRick.appendChild(card);
}

btnRick.addEventListener("click", cargarPersonaje);