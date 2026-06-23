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
    const novoItem = new Item(id, nome, preco, quantidade);
    id++;

    return carrinho.push(novoItem);
}

export function removerItemPorId(id) {
    carrinho = carrinho.filter(item => item !== encontrarItemPorId(id));
    return carrinho;
}

function encontrarItemPorId(id) {
    return carrinho.find(item => item.id === id);
}

export function alterarQuantidadeItem(id, quantidade) {
    carrinho.map(item => {
        if(item.id === id) {
            const novaQuantidade = quantidade;
            item.setValorTotal(novaQuantidade)
            return item.setQuantidade(novaQuantidade);
        }

        return item;
    })
}