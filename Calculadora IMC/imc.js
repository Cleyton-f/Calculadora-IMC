const kg = document.querySelector('#Ikg');
const altura = document.querySelector('#Ialtura');
const result = document.querySelector('#resultado_final');

function Calcular() {
    let imc = kg.value / (altura.value * altura.value);
    let pesoIdeal = "";

    if (imc <= 18) {
        pesoIdeal = "abaixo do peso!"
    } else if (imc <= 24) {
        pesoIdeal = "Peso ideal!"
    } else if (imc <= 29) {
        pesoIdeal = "Sobrepeso!"
    } else if (imc <= 34) {
        pesoIdeal = "Obesidade grau 1!"
    } else if (imc <= 39) {
        pesoIdeal = "Obesidade grau 2!"
    } else {
        pesoIdeal = "Obesidade grau 3!"
    }


    result.innerHTML = ` <hr><br>
                <div class="container_result">

                    <div class="res">
                        <p id="result">${imc.toFixed(2)}</p>
                        <p id="result2">Seu IMC</p>
                    </div>

                    <div class="res2">
                        <p id="result_2">Você está ${pesoIdeal}</p>
                    </div>

                </div>
                <br>
                <hr>
               <div class="link_0">
                    <a href="https://www.tuasaude.com/calculadora/imc/" class="info" target="_blank"> Mais informação
                        sobre o IMC <i class="material-symbols-outlined">share_windows</i></a>
                </div>
                `

    console.log(imc);
}