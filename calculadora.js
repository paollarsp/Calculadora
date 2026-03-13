var resultado = 0;
var apagarVisor = 0;
var operacaoPendente = 0;

const visor = document.getElementById('visor');

function inserir(numero){
    
    if (apagarVisor == 1){
        visor.value = "";
        apagarVisor = 0;
    }

    visor.value += numero;

}

function inserirPonto(){

    if(!visor.value.includes('.')){
        visor.value += '.';
    }

}

function deletar(){

    visor.value = "";
    resultado = 0;

}

function apagar(){

    visor.value = visor.value.substring(0, visor.value.length - 1);

    if (visor.value === "") {
        visor.value = "0";
    }

    resultado = 0;

}

function somar(){
    if(resultado == 0){
        resultado = Number(visor.value);
    } else {
        resultado += Number(visor.value);
    }

    apagarVisor = 1;
    operacaoPendente = 1;

}

function subtrair(){

    if(resultado == 0){
        resultado = Number(visor.value);
    }else{
        resultado -= Number(visor.value);
    }
    
    apagarVisor = 1;
    operacaoPendente = 2;

}

function dividir(){
    if(resultado == 0){
        resultado = Number(visor.value);
    } else {
        resultado /= Number(visor.value);
    }

    apagarVisor = 1;
    operacaoPendente = 3;
}

function multiplicar(){
    if(resultado == 0){
        resultado = Number(visor.value);
    }else{
        resultado *= Number(visor.value);
    }

    apagarVisor = 1;
    operacaoPendente = 4;
}

function calcular(){

    switch(operacaoPendente){
        case 1:
            resultado += Number(visor.value);
            break;
        case 2:
            resultado -= Number(visor.value);
            break;
        case 3:
            if(Number(visor.value) !== 0){
                resultado /= Number(visor.value);
            }
            break;
        case 4: 
            resultado *= Number(visor.value);
            break;
    }

    visor.value = Number(resultado);

    operacaoPendente = 0;
    apagarVisor = 1;
    resultado = 0;
}