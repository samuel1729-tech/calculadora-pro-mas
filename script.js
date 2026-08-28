var pantallaoperacion = document.getElementById("operacion");
var pantallaNumero = document.getElementById("numero");

var numeroActual = "";
var numeroAnterior = "";

var operadorElegido = null;
var empezarNuevo = false;

function actualizarPantalla(){
    if (numeroActual === ""){
        pantallaNumero.textContent = "0";
    }else{
        pantallaNumero.textContent = numeroActual;
    }

    if(pantallaoperacion.textContent === ""){
        pantallaoperacion.textContent = "0";
    }
}

function escribirNumero(digito){
    if (empezarNuevo === true){
        numeroActual = ""; 
        empezarNuevo = false;
    }

    if (numeroActual.length >= 12){
        return;
    }

    if(numeroActual === "0" && digito === "0"){
       return;         
    }

    if (numeroActual === "0" && digito !== "0"){
        numeroActual = digito;
    }else{
        numeroActual = numeroActual + digito;
    }

    actualizarPantalla();
}

function escribirPunto(){
    if (empezarNuevo === true){
        numeroActual = "0";
        empezarNuevo = false;
    }

    if (numeroActual.includes(".")){
        return;
    }

    if (numeroActual === ""){
        numeroActual = "0";
    }

    numeroActual = numeroActual + ".";

    actualizarPantalla();
}

function elegirOperador(operador){
    if (numeroActual === "" && numeroAnterior === ""){
        return;
    }

    if (numeroActual !== "" && numeroAnterior!=="" && operadorElegido !== null){
        calcularResultado();
    }

    if (numeroActual !== ""){
        numeroAnterior = numeroActual;
    }

    operadorElegido = operador;

    numeroActual = "";
    empezarNuevo = false;

    resaltarOperador(operador);

    var simbolo = obtenerSimbolo(operador);
    pantallaoperacion.textContent = numeroAnterior + "" + simbolo;

    actualizarPantalla();
}

function calcularResultado(){
    if (numeroAnterior === "" || numeroActual === "" || operadorElegido ===null){
        return;
    }

    var numA = parseFloat(numeroAnterior);
    var numB = parseFloat(numeroActual);

    var resultado;

    var simbolo = obtenerSimbolo(operadorElegido);
    pantallaoperacion.textContent = numA + " " + simbolo + " " + numB + " =";

    if (operadorElegido === "+"){
         resultado = numA + numB;   
    }

    if (operadorElegido === "-"){
         resultado = numA - numB;   
    }


    if (operadorElegido === "*"){
         resultado = numA * numB;   
    }

    if (operadorElegido === "/"){
        if (numB === 0){
            mostrarError("Error: División por cero");
            return;
        }
        resultado = numA / numB;
    }

    resultado = parseFloat(resultado.toPrecision(10));

    numeroActual = resultado.toString();

    numeroAnterior = "";
    operadorElegido = null;

    empezarNuevo = true;

    quitarResaltadoOperadores();

    animarResultado();

    actualizarPantalla();
}

function limpiarTodo(){
    numeroActual = "";
    numeroAnterior = "";
    operadorElegido = null;
    empezarNuevo = false;

    pantallaoperacion.textContent = 0;

    quitarResaltadoOperadores();
    actualizarPantalla();
}

function borrarUltimo(){
    if (empezarNuevo == true){
        return;
    }
    numeroActual = numeroActual.slice(0, -1);
        
        actualizarPantalla();   
}

function cambiarSigno(){
    if (numeroActual === "" || numeroActual === "0"){
        return;
    }

    if (numeroActual.startsWith("-")){
        numeroActual = numeroActual.slice(1);
    }else{
        numeroActual = "-" + numeroActual;
    }
    actualizarPantalla();
}

function calcularPorcentaje(){
    if (numeroActual === ""){
        return;
    }
    var numero = parseFloat(numeroActual);
    var resultado = numero / 100;

    pantallaoperacion.textContent = numero + "%";
    numeroActual = resultado.toString();

    actualizarPantalla();
}

function calcularRaiz(){
    if (numeroActual === ""){
        return;
    }
    var numero = parseFloat(numeroActual);

    if (numero < 0) {
        mostrarError("Error: Raiz de negativo");
        return;
    }
    var resultado = Math.sqrt(numero);

    pantallaoperacion.textContent = "√(" + numero + ")";
    numeroActual = parseFloat(resultado.toPrecision(10)).toString();

    animarResultado();
    actualizarPantalla();       
}

function calcularCuadrado(){
     if (numeroActual === ""){
        return;
    }

    var numero = parseFloat(numeroActual);
    var resultado = Math.pow(numero, 2);

    pantallaoperacion.textContent = "(" + numero + ")²";
    numeroActual = parseFloat(resultado.toPrecision(12)).toString();

    animarResultado();
    actualizarPantalla();
}

function calcularLogaritmo(){
      if (numeroActual === ""){
        return;
    }

    var numero = parseFloat(numeroActual);

    if (numero <= 0) {
        mostrarError("Error: log de <=0");
        return;
    }

    var resultado = Math.log2(numero);

    pantallaoperacion.textContent = "log(" + numero + ")";
    numeroActual = parseFloat(resultado.toPrecision(10)).toString();

    animarResultado();
    actualizarPantalla();
}


function obtenerSimbolo(operador){
    if (operador === "+") return "+";
    if (operador === "-") return "-";
    if (operador === "*") return "*";
    if (operador === "/") return "/";
    return operador;
}

function mostrarError(mensaje){
    pantallaNumero.textContent = mensaje;
    pantallaNumero.classList.add("error");
    numeroActual = "";
    numeroAnterior = "";
    operadorElegido = null;
    empezarNuevo = true;
    setTimeout(function(){
        pantallaNumero.classList.remove("error");
        actualizarPantalla();
    }, 1500);
}

function resaltarOperador(operador){
    quitarResaltadoOperadores();
    var mapa = {
        "+": "btn-sumar",
        "-": "btn-restar",
        "*": "btn-multiplicar",
        "/": "btn-dividir"
    };
    var id = mapa[operador];
    if (id) {
        var btn = document.getElementById(id);
        if (btn) btn.classList.add("activo");
    }
}

function quitarResaltadoOperadores(){
    var botones = document.querySelectorAll(".btn-operador");
    botones.forEach(function(b){
        b.classList.remove("activo");
    });
}

function iluminarBoton(id){
    var btn = document.getElementById(id);
    if (!btn) return;
    btn.classList.add("presionado");
    setTimeout(function(){
        btn.classList.remove("presionado");
    }, 150);
}

var audioCtx = null;
function iniciarAudio(){
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
}

function reproducirSonido(frecuencia, tipo){
    if (!audioCtx) return;
    var osc = audioCtx.createOscillator();
    var gain = audioCtx.createGain();
    osc.type = tipo || "sine";
    osc.frequency.value = frecuencia;
    gain.gain.value = 0.08;
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.12);
    osc.stop(audioCtx.currentTime + 0.12);
}

document.addEventListener("keydown", function(eventos){
    var tecla = eventos.key;
    iniciarAudio();

    if (tecla === "0"){reproducirSonido(880, "sine"); escribirNumero("0"); iluminarBoton("btn-0");}
    if (tecla === "1"){reproducirSonido(880, "sine"); escribirNumero("1"); iluminarBoton("btn-1");}
    if (tecla === "2"){reproducirSonido(880, "sine"); escribirNumero("2"); iluminarBoton("btn-2");}
    if (tecla === "3"){reproducirSonido(880, "sine"); escribirNumero("3"); iluminarBoton("btn-3");}
    if (tecla === "4"){reproducirSonido(880, "sine"); escribirNumero("4"); iluminarBoton("btn-4");}
    if (tecla === "5"){reproducirSonido(880, "sine"); escribirNumero("5"); iluminarBoton("btn-5");}
    if (tecla === "6"){reproducirSonido(880, "sine"); escribirNumero("6"); iluminarBoton("btn-6");}
    if (tecla === "7"){reproducirSonido(880, "sine"); escribirNumero("7"); iluminarBoton("btn-7");}
    if (tecla === "8"){reproducirSonido(880, "sine"); escribirNumero("8"); iluminarBoton("btn-8");}
    if (tecla === "9"){reproducirSonido(880, "sine"); escribirNumero("9"); iluminarBoton("btn-9");}

    if (tecla === "."){reproducirSonido(880, "sine"); escribirPunto(); iluminarBoton("btn-punto");}

    if (tecla === "+"){reproducirSonido(660, "triangle"); elegirOperador("+"); iluminarBoton("btn-sumar");}
    if (tecla === "-"){reproducirSonido(660, "triangle"); elegirOperador("-"); iluminarBoton("btn-restar");}
    if (tecla === "*"){reproducirSonido(660, "triangle"); elegirOperador("*"); iluminarBoton("btn-multiplicar");}
    if (tecla === "/"){
        eventos.preventDefault();                            
        reproducirSonido(660, "triangle");
        elegirOperador("/");
        iluminarBoton("btn-dividir");
    }
        
    if (tecla === "Enter" || tecla === "="){
        eventos.preventDefault();
        reproducirSonido(1100, "sine");
        calcularResultado();
        iluminarBoton("btn-igual");
    }

    if (tecla === "Backspace"){
        reproducirSonido(440, "sine");
        borrarUltimo();
        iluminarBoton("btn-borrar");
    }

    if (tecla === "Escape"){
        reproducirSonido(330, "sine");
        limpiarTodo();
        iluminarBoton("btn-limpiar");
    } 

});

actualizarPantalla();

// Sonidos y feedback al hacer clic en los botones (no modifica las funciones de cálculo)
document.querySelectorAll(".btn").forEach(function(boton) {
    boton.addEventListener("click", function() {
        iniciarAudio();
        if (boton.classList.contains("btn-numero")) {
            reproducirSonido(880, "sine");
        } else if (boton.classList.contains("btn-operador")) {
            reproducirSonido(660, "triangle");
        } else if (boton.classList.contains("btn-igual")) {
            reproducirSonido(1100, "sine");
        } else {
            reproducirSonido(440, "sine");
        }
        iluminarBoton(boton.id);
    });
});

function animarResultado(){
    pantallaNumero.classList.add("animar");
    pantallaNumero.classList.remove("error");
    setTimeout(function(){
        pantallaNumero.classList.remove("animar");
    }, 300);
}
