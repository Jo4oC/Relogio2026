let objetivos = [
    {
        nome: "Estudar",
        tempo: 0
    },
    {
        nome: "Exercícios",
        tempo: 0
    }
];

let atual = 0;
let intervalo = null;

function atualizarTela(){
    document.getElementById("tituloObjetivo").innerText = objetivos[atual].nome;

    let segundos = objetivos[atual].tempo;

    let h = Math.floor(segundos / 3600);
    let m = Math.floor((segundos % 3600) / 60);
    let s = segundos % 60;

    document.getElementById("tempo").innerText =
        String(h).padStart(2,'0') + ":" +
        String(m).padStart(2,'0') + ":" +
        String(s).padStart(2,'0');
}

function iniciar(){
    if(intervalo) return;

    intervalo = setInterval(()=>{
        objetivos[atual].tempo++;
        atualizarTela();
    },1000);
}

function parar(){
    clearInterval(intervalo);
    intervalo = null;
}

function zerar(){
    objetivos[atual].tempo = 0;
    atualizarTela();
}

function selecionarObjetivo(indice){
    parar();
    atual = indice;
    atualizarTela();
}

atualizarTela();