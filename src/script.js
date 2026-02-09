function numeroAleatorio(){
    const num = Math.floor(Math.random() * 201) 

    return num;
}

async function trocadilhoAleatorio(){
    const response = await fetch("./src/trocadilhos.json")
    const troc = await response.json() 
    
    const indice = Math.floor(Math.random() * troc.length)
    document.querySelector(".puns").innerHTML = troc[indice].trocadilho;
    document.querySelector(".response").innerHTML = troc[indice].resposta;

    document.body.style.background = `rgb(${numeroAleatorio()},${numeroAleatorio()},${numeroAleatorio()})`;
}

trocadilhoAleatorio()


