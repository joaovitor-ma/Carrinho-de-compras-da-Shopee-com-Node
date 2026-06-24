import { Item } from "./item.js";

let carrinho = [];
let id = 1;

export function exibirCarrinho() {
    let valorTotalCarrinho = carrinho.reduce((total, atual) => {
        return total + atual.getValorTotal();
    }, 0)
    return [carrinho, valorTotalCarrinho];
}

export function adicionarNovoItem(nome, preco, quantidade) {
    if(Number.isNaN(preco) || Number.isNaN(quantidade)) {
        console.log("Tipo de entrada inválido para preço ou quantidade");
        return;
    }

    const novoItem = new Item(id, nome, preco, quantidade);
    id++;

    console.log("Produto adicionado com sucesso!");
    return carrinho.push(novoItem);
}

export function removerItemPorId(id) {
    if (carrinho[id] === undefined) {
        console.log("O ID inserido não existe");
        return;
    }

    carrinho = carrinho.filter(item => item !== encontrarItemPorId(id));
    console.log("Item removido do carrinho com sucesso!");
    return carrinho;
}

function encontrarItemPorId(id) {
    return carrinho.find(item => item.id === id);
}

export function alterarQuantidadeItem(id, quantidade) {
    if (carrinho[id] === undefined) {
        console.log("O ID inserido não existe");
        return;
    }

    carrinho.map(item => {
        if(item.id === id) {
            const novaQuantidade = quantidade;
            item.setValorTotal(novaQuantidade);
            return item.setQuantidade(novaQuantidade);
        }

        return item;
    })
}