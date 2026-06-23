import readline from "readline";
import { exibirCarrinho, adicionarNovoItem, alterarQuantidadeItem, removerItemPorId } from "./carrinho.js"

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function exibirListaDeProdutos() {
    console.log("Carrinho:")
    console.log(exibirCarrinho()[0]);
    console.log("===================");
    console.log("Valor total de: R$" + exibirCarrinho()[1]);
    iniciarProjeto();
}

function adicionarItem() {
    rl.question("Insira o nome do produto: ", (nome) => {
        rl.question("Insira o preço do produto: ", (preco) => {
            rl.question("Insira a quantidade desejada: ", (quantidade) => {

                adicionarNovoItem(
                    nome,
                    parseFloat(preco),
                    parseInt(quantidade)
                );

                console.log("Produto adicionado com sucesso!");
                iniciarProjeto();
            });
        });
    });
}


function removerItem() {
    rl.question("Insira o ID do produto que deseja remover: ", (id) => {
        removerItemPorId(parseInt(id));
        console.log("Item removido do carrinho com sucesso!");

        iniciarProjeto();
    })
}

function alterarQuantidade() {
    rl.question("Insira o ID do produto que deseja alterar a quantidade: ", (id) => {
        rl.question("Insira a quantidade desejada do produto: ", (quantidade) => {
            alterarQuantidadeItem(parseInt(id), parseInt(quantidade));

            iniciarProjeto();
        })
    })
}

function selecionarOpcao(opcao) {
    switch (parseInt(opcao)) {
        case 0:
            rl.close();
            break;
        case 1:
            exibirListaDeProdutos();
            break;
        case 2:
            adicionarItem();
            break;
        case 3:
            removerItem();
            break;
        case 4:
            alterarQuantidade();
            break;
        default:
            console.log("Opção inválida");
            iniciarProjeto();
            break;
    }
}

export function iniciarProjeto() {
    rl.question("0 - finalizar a execução do programa\n1 - exibir carrinho\n2 - adicionar item\n3 - remover item por ID\n4 - alterar quantidade de item por ID\n:", (resposta) => {
        return selecionarOpcao(resposta);
    });
}