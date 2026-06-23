export class Item {
    constructor(id, nome, preco, quantidade){
        this.id = id;
        this.nome = nome;
        this.preco = preco;
        this.quantidade = quantidade;
        this.valorTotal = preco * quantidade;
    }

    getId() {
        return this.id;
    }

    setId(id) {
        this.id = id;
    }

    getNome() {
        return this.nome;
    }

    getPreco() {
        return this.preco;
    }

    getQuantidade() {
        return this.quantidade;
    }

    setQuantidade(quantidade) {
        this.quantidade = quantidade;
    }

    getValorTotal() {
        return this.valorTotal;
    }

    setValorTotal(quantidade) {
        this.valorTotal = this.preco * quantidade;
    }
}