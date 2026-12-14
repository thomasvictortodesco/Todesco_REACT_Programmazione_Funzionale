function add (a, b) {
    return a+b;
}

function multiply (a, b) {
    return a * b;
}

function subtract (a, b) {
    return a - b;
}

function divide (a, b) {
    return a/b;
}

function calculate (a, b, callback) {
    return callback(a,b)
}
 
console.log(calculate(10,2, multiply));
console.log(calculate(10,2, add));
console.log(calculate(10,2, subtract));
console.log(calculate(10,2, divide));



function convert (cambio) {
    
    return function eur_doll (e) {
        return `${e} euro corrispondono a ${e*cambio} dollari`;
    }

}

const convertitoreEuroDollaro = convert(1.08);
console.log(convertitoreEuroDollaro(10));

