let pokemons = [];
let p1Score = 0;
let p2Score = 0;

// Step 1: Pehle list fetch karna
fetch( "https://pokeapi.co/api/v2/pokemon/" ) // kam rakha fast load ke liye
  .then( ( res ) => res.json() )
  .then( ( data ) =>
  {
    pokemons = data.results; // store pokemons list
    console.log( "All Pokemons List:", pokemons ); // check list object
  } );
// Step 2: Fight button click
document.getElementById( "fight" ).addEventListener( "click", () =>
{
  let random1 = Math.floor( Math.random() * pokemons.length );
  let random2 = Math.floor( Math.random() * pokemons.length );

  Promise.all( [
    fetch( pokemons[ random1 ].url ).then( ( res ) => res.json() ),
    fetch( pokemons[ random2 ].url ).then( ( res ) => res.json() ),
  ] ).then( ( [ poke1, poke2 ] ) =>
  {
    // console me print kar de full object
    console.log( "Player1 Pokemon Object:", poke1 );
    console.log( "Player2 Pokemon Object:", poke2 );

    renderPokemon( poke1, 0 ); // player1
    renderPokemon( poke2, 1 ); // player2

    // Winner check
    if ( poke1.base_experience > poke2.base_experience )
    {
      p1Score++;
    } else if ( poke2.base_experience > poke1.base_experience )
    {
      p2Score++;
    }

    // Update Scores
    document.querySelector( "#p1_score" ).textContent = p1Score;
    document.querySelector( "#p2_score" ).textContent = p2Score;
  } );
} );

// Step 3: Render Function
function renderPokemon ( poke, index )
{
  document.querySelectorAll( "#img" )[
    index
  ].innerHTML = `<img src="${ poke.sprites.front_default }" />`;

  document.querySelectorAll( "#name" )[ index ].textContent = poke.name;
  document.querySelectorAll( "#experience" )[
    index
  ].textContent = `Exp: ${ poke.base_experience }`;

  let abilitiesList = document.querySelectorAll( "#abilities" )[ index ];
  abilitiesList.innerHTML = "";
  poke.abilities.forEach( ( ab ) =>
  {
    let li = document.createElement( "li" );
    li.textContent = ab.ability.name;
    abilitiesList.appendChild( li );
  } );
}
