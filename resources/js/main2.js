let val1 = parseFloat(document.getElementById('num1').value);//Obtención valores de las casillas
let val2 = parseFloat(document.getElementById('num2').value); 


document.getElementById('restaButton').onclick = () => seleccionarOperador("-");//Asignación funciones lambda a los botones
document.getElementById('sumButton').onclick = () => seleccionarOperador("+");
document.getElementById('multButton').onclick = () => seleccionarOperador("*");
document.getElementById('divButton').onclick = () => seleccionarOperador("/");


function seleccionarOperador(op){
    //window.alert("Operador seleccionado: " + op);

    switch(op){
        case "+":
            suma();
            break;
        case "-":
            resta();
            break;
         case "*":
            multiplicacion();
            break;
         case "/":
            division();
            break;
            
        default:
            window.alert("Operador no reconocido");
    }
}

function suma() {
 
    let s = val1 + val2;
    window.alert("La suma es: " + s);
}

function resta() {
 
    let r = val1 - val2;
    window.alert("La resta es: " + r);
}

function multiplicacion(){
    let m = val1 * val2;
    window.alert("La multiplicación es: " + m);
}

function division(){
    let d = val1 / val2;
    window.alert("La división es: " + d);
}