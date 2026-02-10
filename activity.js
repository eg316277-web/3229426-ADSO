function calcular() {
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);
    let operacion = document.getElementById("operacion").value;

    try {
        if (isNaN(num1) || isNaN(num2)) {
            throw new Error("Ingresa valores numéricos válidos.");
        }
        if (operacion === "par o impar" && isNaN(num1)) {
        
            throw new Error("Ingresa un número válido para verificar si es par o impar.");}
        if (!operacion) {
            throw new Error("Selecciona una operación");
        }

        let resultadofinal;

        switch (operacion) {
            case "suma":
                resultadofinal = suma(num1, num2);
                break;
            case "resta":
                resultadofinal = resta(num1, num2);
                break;
            case "multiplicacion":
                resultadofinal = Multiplicacion(num1, num2);
                break;
            case "par o impar":
                resultadofinal = parimpar(num1, num2); 
                break;
            default:
                throw new Error("Operación no válida");
        }

        // Mostrar si el resultado es correcto
        document.getElementById("resultado").innerHTML = 
            `Resultado de la operación "${operacion}" es: ${resultadofinal}`;

        document.getElementById("resultado").classList.remove("error");

    } catch (error) {
        document.getElementById("resultado").innerHTML = error.message;
        document.getElementById("resultado").classList.add("error");
    } finally {
        console.log("Terminamos");
    }
}

// Funciones matemáticas
function suma(num1, num2) {
    let ressuma = num1 + num2;
    console.log("La suma de los datos:", num1, "+", num2, "es:", ressuma);
    return ressuma;
}

function resta(num1, num2) {
    let resresta = num1 - num2;
    return resresta;
}

function Multiplicacion(num1, num2) {
    let resmultiplica = num1 * num2;
    return resmultiplica;
}


function parimpar(num1, num2) {
    let mensaje1 = num1 % 2 === 0 ? `${num1} es par` : `${num1} es impar`;
    let mensaje2 = num2 % 2 === 0 ? `${num2} es par`  :`${num2} es impar`;
    return `${mensaje1} y ${mensaje2}.`;
}







// === Funciones flecha ===
const sumarFlecha = (a, b) => a + b;
const saludarFlecha = nombre => "Hola, " + nombre + "!";
const obtenerMensajeFlecha = () => "Bienvenido CodeRider";

// === Funciones normales ===
function sumar(a, b) {
  return a + b;
}

function saludar(nombre) {
  return "Hola, " + nombre + "!";
}

// === Función principal ===
function ejecutarOpcion() {
  const opcion = document.getElementById("opcion").value;
  const resultado = document.getElementById("resultado");
  let salida = "";

  switch (opcion) {
    case "sumaNormal":
      salida = "Resultado: " + sumar(5, 3);
      break;

    case "sumaFlecha":
      salida = "Resultado: " + sumarFlecha(5, 3);
      break;

    case "saludoNormal":
      salida = saludar("Coderider");
      break;

    case "saludoFlecha":
      salida = saludarFlecha("Coderider");
      break;

    case "mensaje":
      salida = obtenerMensajeFlecha();
      break;

    default:
      salida = "Selecciona una opción válida.";
  }

  resultado.textContent = salida;
}
