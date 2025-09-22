// 1– Classe Pessoa com os atributos: nome (String) e data nascimento (LocalDate).

const pessoa = {
    nome: [],
    dataDeNascimento: []
}

// 2 – Classe Funcionário que estenda a classe Pessoa, com os atributos: salário (BigDecimal) e função (String).

const funcionario = {
    pessoa: pessoa,
    salario: [],
    funcao: []
}

// 3 – Deve conter uma classe Principal para executar as seguintes ações:
// 3.1 – Inserir todos os funcionários, na mesma ordem e informações da tabela acima.

function main(){
    funcionario.pessoa.nome.push("Maria", "João", "Caio", "Miguel", "Alice", "Heitor", "Arthur", "Laura", "Heloísa", "Helena");
    funcionario.pessoa.dataDeNascimento.push("18/10/2000", "12/05/1990", "02/05/1961", "14/10/1988", "05/01/1995", "19/11/1999", "31/03/1993", "08/07/1994", "24/05/2003", "02/09/1996");
    funcionario.salario.push(2009.44, 2284.38, 9836.14, 19119.88, 2234.68, 1582.72, 4071.84, 3017.45, 1606.85, 2799.93);
    funcionario.funcao.push("Operador", "Operador", "Coordenador", "Diretor", "Recepcionista", "Operador", "Contador", "Gerente", "Eletricista", "Gerente");
}

main();
console.log("Lista inteira:");
console.log(funcionario);

// 3.2 – Remover o funcionário “João” da lista.

const indiceDoJoao = funcionario.pessoa.nome.indexOf("João");

funcionario.pessoa.nome.splice(indiceDoJoao,1);
funcionario.pessoa.dataDeNascimento.splice(indiceDoJoao,1);
funcionario.salario.splice(indiceDoJoao,1);
funcionario.funcao.splice(indiceDoJoao,1);
console.log("Lista sem o João:");
console.log(funcionario);

// 3.3 – Imprimir todos os funcionários com todas suas informações, sendo que:
// • informação de data deve ser exibido no formato dd/mm/aaaa;
// • informação de valor numérico deve ser exibida no formatado com separador de milhar como ponto e decimal como vírgula.

console.log("Dados dos funcionários:");

for (let x = 0; x < funcionario.pessoa.nome.length; x ++){
    let conversaoValor = funcionario.salario[x].toLocaleString('pt-br', {style: 'currency', currency: 'BRL'});
    console.log(`Nome: ${funcionario.pessoa.nome[x]}`);
    console.log(`Data de nascimento já no formato 'dd/mm/aaaa': ${funcionario.pessoa.dataDeNascimento[x]}`);
    console.log(`Salário: ${conversaoValor}`);
    console.log(`Função: ${funcionario.funcao[x]}`);
}

// método alternativo:
// const conversaoValor = funcionario.salario.toLocaleString('pt-br', {style: 'currency', currency: 'BRL'});
// console.log(`Nomes: ${funcionario.pessoa.nome.join(", ")}`);
// console.log(`Datas de nascimento já no formato 'dd/mm/aaaa': ${funcionario.pessoa.dataDeNascimento.join(", ")}`);
// console.log(`Salários: ${conversaoValor}`);
// console.log(`Funções: ${funcionario.funcao.join(", ")}`);

// 3.4 – Os funcionários receberam 10% de aumento de salário, atualizar a lista de funcionários com novo valor.

for (let x = 0; x < funcionario.pessoa.nome.length; x ++){
    funcionario.salario[x] *= 1.1;
}
console.log("Salários atualizados com o aumento de 10%:");
let conversaoValor = funcionario.salario.toLocaleString('pt-br', {style: 'currency', currency: 'BRL'});
console.log(conversaoValor);

// 3.5 – Agrupar os funcionários por função em um MAP, sendo a chave a “função” e o valor a “lista de funcionários”.

for (let x = 0; x < funcionario.pessoa.nome.length; x ++){
    console.log(`Chave: ${funcionario.funcao[x]}`);
    console.log(`Valor: ${funcionario.pessoa.nome[x]}`);
}

// 3.6 – Imprimir os funcionários, agrupados por função.

for (let x = 0; x < funcionario.pessoa.nome.length; x ++){
    console.log(`Funcionário: ${funcionario.pessoa.nome[x]} trabalha como ${funcionario.funcao[x]}`);
}

// 3.8 – Imprimir os funcionários que fazem aniversário no mês 10 e 12.

console.log("Funcionários que fazem aniversário em Outubro e em Dezembro:");
let mesNascimento = [];
for (let x = 0; x < funcionario.pessoa.nome.length; x ++){
    mesNascimento[x] = funcionario.pessoa.dataDeNascimento[x].substring(3,5);
    if ((mesNascimento[x] === "10") ||(mesNascimento[x] === "12")){
        console.log(funcionario.pessoa.nome[x]);
    }
}


// 3.9 – Imprimir o funcionário com a maior idade, exibir os atributos: nome e idade.

let ano = [];
for (let x = 0; x < funcionario.pessoa.nome.length; x ++){
    ano[x] = funcionario.pessoa.dataDeNascimento[x].substring(6,10);
}

ano.sort();
for (let x = 0; x < funcionario.pessoa.nome.length; x ++){
    if (ano[0] === funcionario.pessoa.dataDeNascimento[x].substring(6,10)){
        
        console.log(`O funcionário com a maior idade é o ${funcionario.pessoa.nome[x]} e ele tem ${2025-parseInt(funcionario.pessoa.dataDeNascimento[x].substring(6,10))} anos`);
        
        
    }
}

// 3.10 – Imprimir a lista de funcionários por ordem alfabética.

funcionario.pessoa.nome.sort();
console.log(`A lista de funcionários por ordem alfabética é: ${funcionario.pessoa.nome.join(", ")}`);


// 3.11 – Imprimir o total dos salários dos funcionários.

const totalSalarios = funcionario.salario.reduce((acumulador, valorAtual) => acumulador + valorAtual, 0);
conversaoValor = totalSalarios.toLocaleString('pt-br', {style: 'currency', currency: 'BRL'});
console.log(`O total dos salários é: ${conversaoValor}`);


// 3.12 – Imprimir quantos salários mínimos ganha cada funcionário, considerando que o salário mínimo é R$1212.00.

let qtdeSalariosMinimos = [];
for (let x = 0; x < funcionario.pessoa.nome.length; x ++){
    qtdeSalariosMinimos[x] = funcionario.salario[x] / 1212;
    console.log(`O funcionário ${funcionario.pessoa.nome[x]} recebe ${qtdeSalariosMinimos[x].toFixed(2)} salários mínimos`);
}