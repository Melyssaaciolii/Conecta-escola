const botaoMenu = document.getElementById("botao-menu");
const menuPrincipal = document.getElementById("menu-principal");

botaoMenu.addEventListener("click", function () {

    menuPrincipal.classList.toggle("aberto");

    const estaAberto = menuPrincipal.classList.contains("aberto");

    botaoMenu.setAttribute("aria-expanded", String(estaAberto));

    botaoMenu.setAttribute(
        "aria-label",
        estaAberto ? "Fechar menu" : "Abrir menu"
    );

});

const linksMenu = document.querySelectorAll("#menu-principal a");

linksMenu.forEach(function (link) {

    link.addEventListener("click", function () {

        menuPrincipal.classList.remove("aberto");
        botaoMenu.setAttribute("aria-expanded", "false");
        botaoMenu.setAttribute("aria-label", "Abrir menu");

    });

});

document.addEventListener("click", function (evento) {

    if (!menuPrincipal.contains(evento.target) &&
        !botaoMenu.contains(evento.target)) {

        menuPrincipal.classList.remove("aberto");
        botaoMenu.setAttribute("aria-expanded", "false");
        botaoMenu.setAttribute("aria-label", "Abrir menu");

    }

});

const destinosCartoes = {
    "Agenda": "agenda",
    "Cardápio": "cardapio",
    "Comunicados": "comunicados",
    "Escola em dia": "escola-em-dia"
};

Object.keys(destinosCartoes).forEach(function (idCartao) {

    const cartao = document.getElementById(idCartao);

    if (cartao) {

        cartao.setAttribute("tabindex", "0");
        cartao.setAttribute("role", "link");

        function abrirSecao() {
            window.location.hash = destinosCartoes[idCartao];
        }

        cartao.addEventListener("click", abrirSecao);

        cartao.addEventListener("keydown", function (evento) {

            if (evento.key === "Enter" || evento.key === " ") {
                evento.preventDefault();
                abrirSecao();
            }

        });

    }

});

const cardapio = {

    segunda: {
        manha: "Cuscuz com ovos e suco.",
        almoco: "Arroz, feijão, frango e salada.",
        tarde: "Frutas e iogurte."
    },

    terca: {
        manha: "Pão com queijo e leite.",
        almoco: "Macarrão com carne moída e legumes.",
        tarde: "Bolo de milho e suco."
    },

    quarta: {
        manha: "Tapioca com queijo.",
        almoco: "Arroz, feijão, carne e salada.",
        tarde: "Salada de frutas."
    },

    quinta: {
        manha: "Sanduíche natural e suco.",
        almoco: "Arroz, frango e legumes.",
        tarde: "Biscoitos e vitamina."
    },

    sexta: {
        manha: "Cuscuz com leite.",
        almoco: "Macarrão, frango e salada.",
        tarde: "Bolo e suco natural."
    }

};

const seletorDia = document.getElementById("dia-semana");

function atualizarCardapio() {

    const dia = seletorDia.value;

    document.getElementById("lanche-manha").textContent =
        cardapio[dia].manha;

    document.getElementById("almoco").textContent =
        cardapio[dia].almoco;

    document.getElementById("lanche-tarde").textContent =
        cardapio[dia].tarde;

}

seletorDia.addEventListener("change", atualizarCardapio);

atualizarCardapio();

const formEscola = document.getElementById("form-escola");

formEscola.addEventListener("submit", function (evento) {

    evento.preventDefault();

    document.getElementById("mensagem-escola").textContent =
        "Solicitação simulada com sucesso! Nenhum dado foi enviado.";

    formEscola.reset();

});


const formVoz = document.getElementById("form-voz");

formVoz.addEventListener("submit", function (evento) {

    evento.preventDefault();

    document.getElementById("mensagem-voz").textContent =
        "Envio simulado com sucesso! Obrigada pela participação.";

    formVoz.reset();

});


const formJustificativa =
    document.getElementById("form-justificativa");

formJustificativa.addEventListener("submit", function (evento) {

    evento.preventDefault();

    document.getElementById("mensagem-justificativa").textContent =
        "Justificativa simulada com sucesso! Nenhum dado foi enviado.";

    formJustificativa.reset();

});