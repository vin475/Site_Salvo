let a = 0
let b = 1
let c = 2
let d = 3


let mm = document.getElementById("i1livro")
let mm1 = document.getElementById("id1")

let rr = document.getElementById("i1pesquisa")

img = [
    {img: "img/1.jpg", nome: "a logica do cisne preto", nome1: "A Lógica do Cisne Preto", descricao: "Explora como eventos raros, inesperados e de grande impacto (“cisnes negros”) moldam o mundo, mas quase nunca são previstos por modelos tradicionais. O autor critica a ilusão de controle e defende que precisamos lidar com a incerteza em vez de tentar eliminá-la. " , autor: "_de Nassim Nicholas Taleb", preço: "R$ 101,56", numero: 0},
    {img: "img/2.jpg", nome: "antifragil",nome1: "Antifrágil", descricao: "Continuação da lógica do Cisne Negro, mas agora o foco é em sistemas, pessoas e ideias que não apenas resistem ao caos e ao estresse, mas ficam mais fortes por causa deles. Ele diferencia o que é frágil, robusto e antifrágil, propondo que devemos criar vidas, negócios e hábitos que prosperem na desordem.", autor: "_de Nassim Nicholas Taleb", preço: "R$ 98,32", numero: 1},
    {img: "img/3.jpg", nome: "o poder do habito",nome1: "O Poder do Hábito", descricao: "Mostra como os hábitos funcionam no cérebro, como são formados e como podem ser transformados. Explica o “loop do hábito” (gatilho → rotina → recompensa) e dá exemplos de empresas, atletas e pessoas que mudaram resultados ao compreender esse mecanismo.", autor: "_de Charles Duhigg", preço: "R$ 56,70", numero: 2},
    {img: "img/4.webp", nome: "o cerebro autista", nome1: "O Cérebro Autista", descricao: "Escrito por Temple Grandin (uma das vozes mais influentes do autismo), o livro une ciência e experiência pessoal. Explica como cérebros autistas funcionam de forma diferente, desmistifica estereótipos e mostra o potencial de adaptação, criatividade e habilidades únicas das pessoas no espectro.", autor: "_de Temple Grandin & Richard Panek", preço: "R$ 44,90", numero: 3},
    {img: "img/5.jpg", nome: "the language of emotions",nome1: "The Language of Emotions", descricao: "Um guia sobre como compreender e trabalhar com as emoções em vez de reprimi-las. A autora trata cada emoção como uma mensagem útil sobre o que está acontecendo na mente e no corpo, oferecendo técnicas práticas para lidar com raiva, tristeza, medo, alegria e outras.", autor: "_de Karla McLaren", preço: "US$ 25,00", numero: 4},
    {img: "img/6.jpg", nome: "o animal social",nome1: "O Animal Social", descricao: "Um clássico da psicologia social, mostrando como as pessoas são moldadas por grupos, normas sociais e influências invisíveis. Explica preconceito, conformidade, persuasão e comportamento coletivo de forma acessível, trazendo experimentos famosos da área.", autor: "    de Elliot Aronson", preço: "R$ 69,90", numero: 5},
    {img: "img/7.jpg", nome: "o macaco nu",nome1: "O Macaco Nu", descricao: "Um olhar antropológico sobre o ser humano como um animal entre outros. Analisa comportamentos como sexo, alimentação, criação de filhos e organização social comparando-os com outros primatas. A abordagem é direta e provocativa, ressaltando nossa natureza biológica por trás da cultura.", autor: "_de Desmond Morris", preço: "R$ 11,81", numero: 6},
]

//Carrossel de Imagens


function Atualizar(){
    document.getElementById("C").src = img[a].img
    document.getElementById("D").src = img[b].img
    document.getElementById("E").src = img[c].img
    document.getElementById("F").src = img[d].img
}


function A(){
    a++
    b++
    c++
    d++
    if(a >= img.length){
        a = 0
    }
    if(b >= img.length){
        b = 0
    }
    if(c >= img.length){
        c = 0
    }
    if(d >= img.length){
        d = 0
    }
    Atualizar()
}

function B(){
    a--
    b--
    c--
    d--
    if(a < 0){
        a = img.length - 1
    }
    if(b < 0){
       b = img.length - 1
    }
    if(c < 0){
        c = img.length - 1
    }
    if(d < 0){
        d = img.length - 1
    }
    Atualizar()
}



function C(){
    A()
    B()
    mm.classList.replace('i1livro', 'I1livro')
    mm1.className = 'lado';
    mm1.classList.replace('lado', 'div1i1livro')
    document.getElementById("DivImg").src = img[a].img
    document.getElementById("texto1").textContent = img[a].nome1
    document.getElementById("texto2").textContent = img[a].autor
    document.getElementById("texto3").textContent = img[a].preço
    document.getElementById("texto4").textContent = img[a].descricao
}

function D(){
    A()
    B()
    mm.classList.replace('i1livro', 'I1livro')
    mm1.className = 'lado';
    mm1.classList.replace('lado', 'div2i1livro')
    document.getElementById("DivImg").src = img[b].img
    document.getElementById("texto1").textContent = img[b].nome1
    document.getElementById("texto3").textContent = img[b].preço
    document.getElementById("texto4").textContent = img[b].descricao
}

function E(){
    A()
    B()
    mm.classList.replace('i1livro', 'I1livro')
    mm1.className = 'lado';
    mm1.classList.replace('lado', 'div3i1livro')
    document.getElementById("DivImg").src = img[c].img
    document.getElementById("texto1").textContent = img[c].nome1
    document.getElementById("texto3").textContent = img[c].preço
    document.getElementById("texto4").textContent = img[c].descricao
}

function F(){
    A()
    B()
    mm.classList.replace('i1livro', 'I1livro')
    mm1.className = 'lado';
    mm1.classList.replace('lado', 'div4i1livro')
    document.getElementById("DivImg").src = img[d].img
    document.getElementById("texto1").textContent = img[d].nome1
    document.getElementById("texto3").textContent = img[d].preço
    document.getElementById("texto4").textContent = img[d].descricao
}


function S(){
    mm.classList.replace('I1livro', 'i1livro')
}


function R(){
    rr.classList.replace('i1pesquisa', 'I1pesquisa')
    const valor = document.getElementById("Ler1").value.trim().toLowerCase()
    const indice = img.findIndex(mimi => mimi.nome.toLowerCase().includes(valor));
    const encontrado = img.find(mimi => mimi.nome.toLowerCase().includes(valor))
    if (valor == "") {
        document.getElementById("i1pesquisaimg").src = "img/13.webp"
        document.getElementById("autor").textContent = ""
        document.getElementById("livro").textContent = ""
        document.getElementById("valor").textContent = ""
        document.getElementById("descricao").textContent = ""
    } else if (encontrado){
        document.getElementById("i1pesquisaimg").src = encontrado.img
        document.getElementById("autor").textContent = img[indice].autor
        document.getElementById("livro").textContent = img[indice].nome1
        document.getElementById("valor").textContent = img[indice].preço
        document.getElementById("descricao").textContent = img[indice].descricao
    }
}

function L(){
    rr.classList.replace('I1pesquisa', 'i1pesquisa')
}

