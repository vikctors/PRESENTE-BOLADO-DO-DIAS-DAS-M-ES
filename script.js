// CORAÇÕES SUBINDO

for(let i = 0; i < 20; i++){

    let heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.animationDuration =
    (Math.random() * 5 + 5) + "s";

    heart.style.fontSize =
    (Math.random() * 20 + 10) + "px";

    document.body.appendChild(heart);
}


// MOSTRAR FOTO

function mostrarSurpresa(){

    document.getElementById("foto")
    .style.display = "block";

    escreverTexto(
      "O melhor presente sou eu 😌"
    );

    criarConfete();
}


// TEXTO DIGITANDO

function escreverTexto(texto){

    let i = 0;

    let alvo =
    document.getElementById("texto");

    alvo.innerHTML = "";

    let timer = setInterval(() => {

        alvo.innerHTML += texto.charAt(i);

        i++;

        if(i >= texto.length){

            clearInterval(timer);

        }

    }, 80);
}


// CONFETE

function criarConfete(){

    for(let i = 0; i < 80; i++){

        let c = document.createElement("div");

        c.classList.add("confete");

        c.style.left =
        Math.random() * 100 + "vw";

        c.style.background =
        `hsl(${Math.random() * 360},100%,50%)`;

        c.style.animationDuration =
        (Math.random() * 2 + 2) + "s";

        document.body.appendChild(c);

        setTimeout(() => {

            c.remove();

        }, 3000);
    }
}