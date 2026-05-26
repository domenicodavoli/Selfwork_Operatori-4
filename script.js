let numGatti = 44;
let gatti_in_fila = 6;
let numFile = Math.round(numGatti / gatti_in_fila);
let gattiFuori = numGatti % gatti_in_fila;
let gattiMancanti = gatti_in_fila - gattiFuori;

// console.log(numGatti);
// console.log(gatti_in_fila);
// console.log(gattiMancanti);
// console.log(gattiFuori);

console.log(`Ci sono ${numFile} file di gatti e ne mancano ${gattiMancanti} per una nuova fila, con un avanzo di ${gattiFuori} gatti`);