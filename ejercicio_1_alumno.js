// Plantilla para alumnos - Tema07 Ejercicio 1
// Completa las funciones marcadas con TODO y ejecuta desde el navegador.

// Helper functions
function byId(id) {
  return document.getElementById(id);
}

function setOut(id, text) {
  byId(id).textContent = text;
}

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', function() {

// Ejercicio 1 - raizCuadrada (plantilla)
document.getElementById('run-e1').addEventListener('click', function () {
  const v = parseFloat(document.getElementById('a-e1').value);
  const out = document.getElementById('out-e1');
  // TODO: implementar raizCuadrada(numero) 
  function raizCuadrada(numero){
    if (isNaN(numero)) return "Error: introduce un número válido";
    if (numero < 0)   return "Error: no se admite número negativo";
    return Math.sqrt(numero);
  }
  const res = raizCuadrada(v);
  out.textContent = `Resultado: ${res}`;
});

// Ejercicio 2 - alerta (plantilla)
document.getElementById('run-e2').addEventListener('click', function () {
  const msg = document.getElementById('a-e2').value || 'Mensaje de ejemplo';
  function alerta(mensaje){ alert(mensaje); }
  alerta(msg);
  document.getElementById('out-e2').textContent = "alerta";
});

// Ejercicio 3 - new Function (plantilla)
byId('run-e3').addEventListener('click', () => {
  const a = parseFloat(byId('a-e3a').value);
  const b = parseFloat(byId('a-e3b').value);
  if (isNaN(a) || isNaN(b)) return setOut('out-e3','Error: introduce números válidos.');
  const sumar = new Function('a','b','return a + b;');
  setOut('out-e3', `Suma: ${sumar(a,b)}`);
});

// Ejercicio 4 - Hoisting con var (plantilla)
document.getElementById('run-e4').addEventListener('click', function () {
  // TODO: reproduce el ejemplo en el código editando esta función.
  function demoHoisting(){
    console.log("Valor de x antes de asignar ", x); // undefined
    var x = 42;
    console.log("Valor de x después de asignar", x); // 42
    return 'Mira la consola: primero undefined, luego 42.';
  }
  setOut('out-e4', demoHoisting());
});

// Ejercicio 5 - IIFE (plantilla)
document.getElementById('run-e5').addEventListener('click', function () {
  // TODO: crea una IIFE que haga console.log y devuelva un valor. Luego muestra el resultado aquí.
  const valor = (function(){
    console.log('IIFE ejecutada inmediatamente.');
    return 'Valor devuelto por la IIFE ';
  })();
  setOut('out-e5', valor);
});

// Ejercicio 6 - Función anónima dividir (plantilla)
document.getElementById('run-e6').addEventListener('click', function () {
  // TODO: define y usa esa función para devolver el resultado
  const a = parseFloat(byId('a-e6a')?.value);
  const b = parseFloat(byId('a-e6b')?.value);
  const dividir = function(x,y){
    if (isNaN(x) || isNaN(y)) return 'Error: introduce números válidos.';
    if (y === 0) return 'Error: división por cero.';
    return x / y;
  };
  setOut('out-e6', `Resultado: ${dividir(a,b)}`);
});

// Ejercicio 7 - Función flecha multiplicar (plantilla)
document.getElementById('run-e7').addEventListener('click', function () {
  // TODO: implementa una función flecha multiplicar = 
  const a = parseFloat(byId('a-e7a')?.value);
  const b = parseFloat(byId('a-e7b')?.value);
  if (isNaN(a) || isNaN(b)) return setOut('out-e7','Error: introduce números válidos.');
  const multiplicar = (x,y) => x * y;
  setOut('out-e7', `Resultado: ${multiplicar(a,b)}`);
});

// Ejercicio 8 - Parámetros por defecto (plantilla)
document.getElementById('run-e8').addEventListener('click', function () {
  // TODO: implementar function saludar
  function saludar(nombre = 'Invitado'){ return 'Hola, ' + nombre; }
  const nombre = byId('a-e8')?.value || undefined;
  setOut('out-e8', saludar(nombre));
});

// Ejercicio 9 - Funciones anidadas (plantilla)
document.getElementById('run-e9').addEventListener('click', function () {
  // TODO: implementar función externa e interna
  function externa(){
    let contador = 0;
    function interna(){ contador += 1; return contador; }
    return interna();
  }
  setOut('out-e9', `Closure OK → valor: ${externa()}`);
});

// Ejercicio 10 - Métodos nativos (plantilla)
document.getElementById('run-e10').addEventListener('click', function () {
  // TODO: usa los métodos nativos vistos (length, toUpperCase, trim, indexOf, Math.random, Date.now)
  const txt = byId('a-e10')?.value || '';
  const lines = [];
  lines.push('length: ' + txt.length);
  lines.push("toUpperCase: '" + txt.toUpperCase() + "'");
  lines.push("trim: '" + txt.trim() + "'");
  lines.push("indexOf 'Mundo': " + txt.indexOf('Mundo'));
  lines.push('Math.random(): ' + Math.random().toFixed(4));
  lines.push('Date.now(): ' + Date.now());
  setOut('out-e10', lines.join(' | '));
});

}); // End DOMContentLoaded
