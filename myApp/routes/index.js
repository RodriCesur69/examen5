var express = require('express');
var router = express.Router();
var dataService = require("../data/dataService");

router.get('/', function(req, res, next) {
  var losPokemons = dataService.findAllPokemons();
  var losTipos = dataService.findAllPokemonTypes();
  
  console.log(req.query);

  res.render('index', { 
    pokemons: losPokemons, 
    tipos: Array.from(losTipos) 
  });
});

router.get("/pokemon/:id", function(req, res, next) {
  var elPokemon = dataService.findPokemonById(req.params.id);
  var losTipos = dataService.findAllPokemonTypes();
  
  console.log(elPokemon);
  
  if (elPokemon) {
    res.render('detalle', { 
        pokemon: elPokemon, 
        tipos: Array.from(losTipos) 
    });
  } else {
    res.send("No encontrado");
  }
});

router.get("/tipo/:tipo", function(req, res, next) {
  var tipo = req.params.tipo;
  var filtrados = dataService.findAllPokemonsByType(tipo);
  var losTipos = dataService.findAllPokemonTypes();

  res.render('index', { 
    pokemons: filtrados, 
    tipos: Array.from(losTipos) 
  });
});

module.exports = router;