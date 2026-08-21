/* =========================================================
   ACESSO FÁCIL
   JavaScript de acessibilidade e interação
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       ELEMENTOS
    ====================================================== */

    const body = document.body;

    const aumentarFonte = document.getElementById("aumentarFonte");
    const diminuirFonte = document.getElementById("diminuirFonte");
    const contraste = document.getElementById("contraste");
    const lerPagina = document.getElementById("lerPagina");
    const pararLeitura = document.getElementById("pararLeitura");
    const resetar = document.getElementById("resetar");

    const contraste2 = document.getElementById("contraste2");
    const aumentarFonte2 = document.getElementById("aumentarFonte2");

    const lerRecursos = document.getElementById("lerRecursos");

    const ouvirApresentacao =
        document.getElementById("ouvirApresentacao");

    const lerCompromisso =
        document.getElementById("lerCompromisso");

    const focoTeclado =
        document.getElementById("focoTeclado");

    const voltarTopo =
        document.getElementById("voltarTopo");

    /* =====================================================
       TAMANHO DA FONTE
    ====================================================== */

    let nivelFonte =
        Number(localStorage.getItem("nivelFonte")) || 0;


    function aplicarFonte() {

        body.classList.remove(
            "large-text",
            "extra-large-text"
        );

        if (nivelFonte === 1) {

            body.classList.add("large-text");

        } else if (nivelFonte >= 2) {

            body.classList.add("extra-large-text");

        }

        localStorage.setItem(
            "nivelFonte",
            nivelFonte
        );
    }


    function aumentarTamanhoFonte() {

        if (nivelFonte < 2) {

            nivelFonte++;

            aplicarFonte();

            anunciar(
                "Tamanho da fonte aumentado."
            );

        } else {

            anunciar(
                "A fonte já está no tamanho máximo."
            );

        }
    }


    function diminuirTamanhoFonte() {

        if (nivelFonte > 0) {

            nivelFonte--;

            aplicarFonte();

            anunciar(
                "Tamanho da fonte diminuído."
            );

        } else {

            anunciar(
                "A fonte já está no tamanho mínimo."
            );

        }
    }


    aumentarFonte.addEventListener(
        "click",
        aumentarTamanhoFonte
    );

    diminuirFonte.addEventListener(
        "click",
        diminuirTamanhoFonte
    );

    aumentarFonte2.addEventListener(
        "click",
        aumentarTamanhoFonte
    );


    /* =====================================================
       ALTO CONTRASTE
    ====================================================== */

    let contrasteAtivo =
        localStorage.getItem("altoContraste") === "true";


    function aplicarContraste() {

        body.classList.toggle(
            "high-contrast",
            contrasteAtivo
        );

        const texto =
            contrasteAtivo
                ? "Desativar contraste"
                : "Ativar contraste";

        contraste.setAttribute(
            "aria-label",
            texto
        );

        contraste.setAttribute(
            "title",
            texto
        );

        localStorage.setItem(
            "altoContraste",
            contrasteAtivo
        );
    }


    function alternarContraste() {

        contrasteAtivo =
            !contrasteAtivo;

        aplicarContraste();

        anunciar(
            contrasteAtivo
                ? "Alto contraste ativado."
                : "Alto contraste desativado."
        );
    }


    contraste.addEventListener(
        "click",
        alternarContraste
    );

    contraste2.addEventListener(
        "click",
        alternarContraste
    );


    /* =====================================================
       LEITOR DE TEXTO / SÍNTESE DE VOZ
    ====================================================== */

    function falar(texto) {

        if (!("speechSynthesis" in window)) {

            alert(
                "Seu navegador não oferece suporte à leitura de texto."
            );

            return;
        }

        window.speechSynthesis.cancel();

        const fala =
            new SpeechSynthesisUtterance(texto);

        fala.lang = "pt-BR";

        fala.rate = 0.9;

        fala.pitch = 1;

        fala.volume = 1;

        window.speechSynthesis.speak(fala);
    }


    function pararFala() {

        if ("speechSynthesis" in window) {

            window.speechSynthesis.cancel();

            anunciar(
                "Leitura interrompida."
            );
        }
    }


    function lerConteudoPagina() {

        const conteudo =
            document.querySelector("main");

        if (!conteudo) return;

        const texto =
            conteudo.innerText;

        falar(texto);
    }


    lerPagina.addEventListener(
        "click",
        lerConteudoPagina
    );

    pararLeitura.addEventListener(
        "click",
        pararFala
    );


    ouvirApresentacao.addEventListener(
        "click",
        () => {

            falar(
                "Bem-vindo ao Acesso Fácil. " +
                "Esta é uma plataforma educacional acessível " +
                "desenvolvida para facilitar o acesso ao conhecimento " +
                "por pessoas cegas ou com baixa visão. " +
                "Utilize a barra de acessibilidade para ajustar a fonte, " +
                "ativar o alto contraste ou ouvir o conteúdo."
            );

        }
    );


    lerRecursos.addEventListener(
        "click",
        () => {

            falar(
                "Recursos assistivos. " +
                "Leitor de texto, fonte ajustável, alto contraste " +
                "e navegação por teclado."
            );

        }
    );


    lerCompromisso.addEventListener(
        "click",
        () => {

            falar(
                "A tecnologia deve ser acessível para todos. " +
                "Pequenas escolhas no desenvolvimento podem fazer " +
                "uma grande diferença na autonomia das pessoas."
            );

        }
    );


    /* =====================================================
       SISTEMA DE AVISOS PARA LEITORES DE TELA
    ====================================================== */

    function anunciar(mensagem) {

        let area =
            document.getElementById(
                "liveRegion"
            );

        if (!area) {

            area =
                document.createElement("div");

            area.id = "liveRegion";

            area.setAttribute(
                "aria-live",
                "polite"
            );

            area.setAttribute(
                "aria-atomic",
                "true"
            );

            area.style.position = "absolute";
            area.style.width = "1px";
            area.style.height = "1px";
            area.style.overflow = "hidden";
            area.style.clip = "rect(0,0,0,0)";

            document.body.appendChild(area);
        }

        area.textContent = mensagem;
    }


    /* =====================================================
       FLASHCARDS
    ====================================================== */

    const flashcards = [

        {
            titulo: "O que é acessibilidade digital?",

            resposta:
                "Acessibilidade digital é a criação de sites, " +
                "aplicativos e conteúdos que possam ser utilizados " +
                "pelo maior número possível de pessoas, incluindo " +
                "pessoas com deficiência."
        },

        {
            titulo: "O que é HTML semântico?",

            resposta:
                "HTML semântico utiliza elementos que descrevem " +
                "corretamente o significado e a função de cada parte " +
                "da página, como main, section, article, header e footer."
        },

        {
            titulo: "Por que o atributo alt é importante?",

            resposta:
                "O atributo alt fornece uma descrição textual " +
                "de imagens. Essa descrição pode ser interpretada " +
                "por leitores de tela utilizados por pessoas cegas."
        },

        {
            titulo: "O que é alto contraste?",

            resposta:
                "Alto contraste é uma configuração visual que aumenta " +
                "a diferença entre as cores do texto e do fundo, " +
                "facilitando a leitura para pessoas com baixa visão."
        },

        {
            titulo: "O que é um leitor de tela?",

            resposta:
                "Um leitor de tela é uma tecnologia assistiva que " +
                "interpreta informações exibidas na tela e as apresenta " +
                "por meio de voz sintetizada ou dispositivos Braille."
        },

        {
            titulo: "Por que o teclado é importante?",

            resposta:
                "A navegação por teclado permite que pessoas que não " +
                "utilizam mouse possam acessar links, botões, menus " +
                "e outros componentes de uma página."
        }

    ];


    let cardAtual = 0;

    const pergunta =
        document.getElementById("pergunta");

    const resposta =
        document.getElementById("resposta");

    const tipoCard =
        document.getElementById("tipoCard");

    const contador =
        document.getElementById("contador");

    const mostrarResposta =
        document.getElementById("mostrarResposta");

    const lerCard =
        document.getElementById("lerCard");

    const anterior =
        document.getElementById("anterior");

    const proximo =
        document.getElementById("proximo");


    function atualizarFlashcard() {

        const card =
            flashcards[cardAtual];

        pergunta.textContent =
            card.titulo;

        resposta.innerHTML =
            `<p>${card.resposta}</p>`;

        resposta.hidden = true;

        mostrarResposta.innerHTML =
            `<i class="bi bi-eye"></i>
             Mostrar resposta`;

        tipoCard.textContent =
            `FLASHCARD ${String(cardAtual + 1).padStart(2, "0")}`;

        contador.textContent =
            `${cardAtual + 1} de ${flashcards.length}`;

        anunciar(
            `Flashcard ${cardAtual + 1} de
             ${flashcards.length}.
             ${card.titulo}`
        );
    }


    mostrarResposta.addEventListener(
        "click",
        () => {

            const escondida =
                resposta.hidden;

            resposta.hidden =
                !escondida;

            if (escondida) {

                mostrarResposta.innerHTML =
                    `<i class="bi bi-eye-slash"></i>
                     Esconder resposta`;

                anunciar(
                    `Resposta:
                     ${flashcards[cardAtual].resposta}`
                );

            } else {

                mostrarResposta.innerHTML =
                    `<i class="bi bi-eye"></i>
                     Mostrar resposta`;

                anunciar(
                    "Resposta escondida."
                );
            }
        }
    );


    lerCard.addEventListener(
        "click",
        () => {

            const card =
                flashcards[cardAtual];

            falar(
                `${card.titulo}. Resposta:
                 ${card.resposta}`
            );

        }
    );


    anterior.addEventListener(
        "click",
        () => {

            cardAtual--;

            if (cardAtual < 0) {

                cardAtual =
                    flashcards.length - 1;
            }

            atualizarFlashcard();
        }
    );


    proximo.addEventListener(
        "click",
        () => {

            cardAtual++;

            if (cardAtual >= flashcards.length) {

                cardAtual = 0;
            }

            atualizarFlashcard();
        }
    );


    /* =====================================================
       TECLADO NOS FLASHCARDS
    ====================================================== */

    const flashcard =
        document.getElementById("flashcard");


    flashcard.addEventListener(
        "keydown",
        (evento) => {

            if (evento.key === "ArrowRight") {

                proximo.click();

            } else if (evento.key === "ArrowLeft") {

                anterior.click();

            } else if (
                evento.key === "Enter" ||
                evento.key === " "
            ) {

                evento.preventDefault();

                mostrarResposta.click();
            }

        }
    );


    /* =====================================================
       TESTE DE FOCO DO TECLADO
    ====================================================== */

    focoTeclado.addEventListener(
        "click",
        () => {

            flashcard.focus();

            anunciar(
                "Foco direcionado para os flashcards. " +
                "Use as setas esquerda e direita para navegar."
            );

        }
    );


    /* =====================================================
       VOLTAR AO TOPO
    ====================================================== */

    window.addEventListener(
        "scroll",
        () => {

            if (window.scrollY > 500) {

                voltarTopo.classList.add(
                    "visible"
                );

            } else {

                voltarTopo.classList.remove(
                    "visible"
                );
            }

        }
    );


    voltarTopo.addEventListener(
        "click",
        () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

            anunciar(
                "Voltando ao início da página."
            );
        }
    );


    /* =====================================================
       RESTAURAR CONFIGURAÇÕES
    ====================================================== */

    resetar.addEventListener(
        "click",
        () => {

            nivelFonte = 0;

            contrasteAtivo = false;

            aplicarFonte();

            aplicarContraste();

            window.speechSynthesis.cancel();

            anunciar(
                "Configurações de acessibilidade restauradas."
            );

        }
    );


    /* =====================================================
       ATALHOS DE TECLADO
    ====================================================== */

    document.addEventListener(
        "keydown",
        (evento) => {

            /*
             * Alt + A
             * Aumenta fonte
             */

            if (
                evento.altKey &&
                evento.key.toLowerCase() === "a"
            ) {

                evento.preventDefault();

                aumentarTamanhoFonte();
            }


            /*
             * Alt + C
             * Contraste
             */

            if (
                evento.altKey &&
                evento.key.toLowerCase() === "c"
            ) {

                evento.preventDefault();

                alternarContraste();
            }


            /*
             * Alt + L
             * Leitura
             */

            if (
                evento.altKey &&
                evento.key.toLowerCase() === "l"
            ) {

                evento.preventDefault();

                lerConteudoPagina();
            }


            /*
             * Escape
             * Para leitura
             */

            if (evento.key === "Escape") {

                pararFala();
            }

        }
    );


    /* =====================================================
       INICIALIZAÇÃO
    ====================================================== */

    aplicarFonte();

    aplicarContraste();

    atualizarFlashcard();

});