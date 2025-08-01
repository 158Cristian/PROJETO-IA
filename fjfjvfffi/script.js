const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Após a escola, você encontra uma nova tecnologia: um chat capaz de responder todas as suas dúvidas e criar imagens e áudios realistas. O que você pensa?",
        alternativas: [
            {
                texto: "Isso é assustador! Não sei até onde isso pode chegar.",
                afirmacao: "No início, ficou com medo do poder dessa tecnologia, mas a curiosidade falava mais alto."
            },
            {
                texto: "Isso é incrível! Quero aprender como essa IA pode melhorar meu dia a dia.",
                afirmacao: "Você decidiu explorar todas as possibilidades que a IA oferece, e logo ficou fascinado por suas capacidades."
            }
        ]
    },
    {
        enunciado: "Sua professora de tecnologia propõe um trabalho sobre como usar IA nas aulas. O que você faz?",
        alternativas: [
            {
                texto: "Usa uma ferramenta de IA para buscar informações e simplificar o entendimento.",
                afirmacao: "Você utilizou a IA para encontrar dados valiosos e explicações claras, tornando o trabalho mais completo e fácil de entender."
            },
            {
                texto: "Prefere escrever o trabalho com base no que aprendeu na escola e com os colegas.",
                afirmacao: "Você sentiu mais confortável com os próprios recursos, mas ainda ficou curioso sobre como a IA poderia auxiliar no processo."
            }
        ]
    },
    {
        enunciado: "Durante o debate sobre IA, você é questionado sobre o impacto da tecnologia no futuro. Qual é a sua opinião?",
        alternativas: [
            {
                texto: "A IA pode criar novas oportunidades e melhorar nossas habilidades.",
                afirmacao: "Você vê a IA como uma ferramenta capaz de impulsionar inovações e criar novos empregos no mercado de trabalho."
            },
            {
                texto: "Me preocupo com a perda de empregos para as máquinas e defendo a proteção dos trabalhadores.",
                afirmacao: "Sua preocupação com as pessoas levou você a se envolver em debates sobre o uso ético da IA e como proteger os empregos humanos."
            }
        ]
    },
    {
        enunciado: "Agora você precisa criar uma imagem sobre o impacto da IA. Como você faz isso?",
        alternativas: [
            {
                texto: "Crio uma imagem usando uma plataforma tradicional de design, como o Paint.",
                afirmacao: "Você se dedicou ao design tradicional, mas logo percebeu que as ferramentas digitais podem ajudar muito quem tem dificuldades em desenhar."
            },
            {
                texto: "Uso um gerador de imagens de IA para acelerar o processo.",
                afirmacao: "Você ficou impressionado com a rapidez com que a IA gerou a imagem e, agora, compartilha suas descobertas com outros, ensinando-os a usar essas ferramentas também."
            }
        ]
    },
    {
        enunciado: "Seu grupo de biologia está atrasado para entregar o trabalho, e um colega usou IA para fazer tudo. O que você faz?",
        alternativas: [
            {
                texto: "Não vejo problema, escrever comandos para o chat é uma contribuição válida.",
                afirmacao: "Você começou a usar a IA para realizar tudo sozinho e logo se sentiu dependente da tecnologia para todas as tarefas."
            },
            {
                texto: "Revisar e adaptar o trabalho é essencial, já que a IA pode errar. Contribuo com minha visão também.",
                afirmacao: "Você percebeu que a IA pode ser útil, mas sempre precisa de um toque pessoal e revisão, pois as máquinas não conseguem entender nuances como um humano."
            }
        ]
    },
];

let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "Em 2049...";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();
