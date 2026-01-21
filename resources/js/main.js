
 
 
 
 /**
  * 
  * function enviarDatos() {
    let val1 = parseFloat(document.getElementById('num1').value);
    let val2 = parseFloat(document.getElementById('num2').value);  
    window.alert("Valor 1: " + val1 + " Valor 2: " + val2);
}
 
  * 
  * 
  *  const buttonAdd = document.getElementById("sumButton"); 
 const val1 = parseFloat(document.getElementById('num1').value);
 const val2 = parseFloat(document.getElementById('num2').value);  

 buttonAdd.addEventListener("click", function() {

   window.alert("El resultado de la suma es: ");

  
 });
  */
 



/**
 * function data() {
    val1 = parseFloat(document.getElementById('num1').value);
    val2 = parseFloat(document.getElementById('num2').value);  
    window.alert("Valor 1: " + val1 + " Valor 2: " + val2);
    
    let sumButton1 = document.getElementById("sumButton"); 
    let clickeado = sumButton1.checked
    window.alert("Boton: " + sumButton.);
    if(sumButton.clicked == true){
        window.alert("El resultado de la suma es: " + suma(val1,val2));
    }else{
    }
    

}
 */
const miBotonSum = document.getElementById("sumButton");
const valorMiBotonSum = miBotonSum.value;
const val1 = parseFloat(document.getElementById('num1').value);
const val2 = parseFloat(document.getElementById('num2').value); 
//window.alert("Valor del boton suma: " + valorMiBotonSum+ val1); 

if(valorMiBotonSum == "btn-suma"){
    suma();
}

// 1. Obtener el elemento del DOM
//const boton = document.getElementById('miBoton');

// 2. Definir la función que se ejecutará
function manejarClick() {
  console.log('Se detectó un clic');
  window.alert("Se detectó un clic en el botón de suma");
  // Aquí puedes poner la lógica que desees, como cambiar texto, etc.
}

// 3. Asignar el evento
miBotonSum.addEventListener('click', manejarClick());

function suma() {
    //window.alert("Valor 1: " + val1 + " Valor 2: " + val2);
    let s = val1 + val2;
    //window.alert("La suma es: " + s);
    window.alert("La suma es: " + s);
}




/**
 * let val1 = parseFloat(document.getElementById('num1').value);
let val2 = parseFloat(document.getElementById('num2').value);
let resul = suma


function suma(val1, val2) {
    let s = val1 + val2;
    window.alert("La suma es: " + s);
    return s;
}

function resta() {
    let val1 = parseFloat(document.getElementById('num1').value);
let val2 = parseFloat(document.getElementById('num2').value);
    let r = val1 - val2;
    window.alert("La resta es: " + r);
}
 */
