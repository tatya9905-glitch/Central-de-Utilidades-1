
// CALCULADORA DE DESCONTOS

function calcularDesconto(preco, percentual) {
    const economia = preco * percentual / 100;
    const valorFinal = preco - economia;

    return {
        economia: economia,
        valorFinal: valorFinal
    };
}

function ferramentaDescontos() {
    const preco = Number(prompt(
        "Informe o preço original do produto:",
        "200"
    ));

    if (!Number.isFinite(preco) || preco <= 0) {
        alert("Informe um preço válido.");
        return;
    }

    const percentual = Number(prompt(
        "Informe o percentual de desconto:",
        "15"
    ));

    if (!Number.isFinite(percentual) ||
        percentual < 0 || percentual > 100) {
        alert("Informe um desconto entre 0 e 100%.");
        return;
    }

    const resultado = calcularDesconto(preco, percentual);

    alert(
        "CALCULADORA DE DESCONTOS\n\n" +
        "Preço original: R$ " + preco.toFixed(2) +
        "\nDesconto: " + percentual + "%" +
        "\nValor economizado: R$ " +
        resultado.economia.toFixed(2) +
        "\nPreço final: R$ " +
        resultado.valorFinal.toFixed(2)
    );
}


// CALCULADORA DE PARCELAS

function calcularParcelas(valor, quantidade) {
    return valor / quantidade;
}

function ferramentaParcelas() {
    const valor = Number(prompt(
        "Informe o valor total da compra:",
        "600"
    ));

    if (!Number.isFinite(valor) || valor <= 0) {
        alert("Informe um valor válido.");
        return;
    }

    const quantidade = Number(prompt(
        "Informe a quantidade de parcelas:",
        "6"
    ));

    if (!Number.isInteger(quantidade) || quantidade <= 0) {
        alert("Informe uma quantidade válida de parcelas.");
        return;
    }

    const parcela = calcularParcelas(valor, quantidade);

    alert(
        "CALCULADORA DE PARCELAS\n\n" +
        "Valor total: R$ " + valor.toFixed(2) +
        "\nQuantidade de parcelas: " + quantidade +
        "\nValor de cada parcela: R$ " + parcela.toFixed(2)
    );
}


// SIMULADOR DE INVESTIMENTOS

function simularInvestimento(inicial, aporte, taxa, meses) {
    let saldo = inicial;
    let totalInvestido = inicial;

    for (let i = 1; i <= meses; i++) {
        saldo = saldo + (saldo * taxa / 100);
        saldo = saldo + aporte;
        totalInvestido = totalInvestido + aporte;
    }

    const rendimento = saldo - totalInvestido;

    return {
        saldoFinal: saldo,
        totalInvestido: totalInvestido,
        rendimento: rendimento
    };
}

function ferramentaInvestimentos() {
    const inicial = Number(prompt(
        "Informe o valor inicial do investimento:",
        "1000"
    ));

    if (!Number.isFinite(inicial) || inicial < 0) {
        alert("Informe um valor inicial válido.");
        return;
    }

    const aporte = Number(prompt(
        "Informe o valor do aporte mensal:",
        "200"
    ));

    if (!Number.isFinite(aporte) || aporte < 0) {
        alert("Informe um aporte válido.");
        return;
    }

    const taxa = Number(prompt(
        "Informe a taxa de rendimento mensal (%):",
        "1"
    ));

    if (!Number.isFinite(taxa) || taxa < 0) {
        alert("Informe uma taxa válida.");
        return;
    }

    const meses = Number(prompt(
        "Informe o período em meses:",
        "12"
    ));

    if (!Number.isInteger(meses) || meses <= 0) {
        alert("Informe uma quantidade válida de meses.");
        return;
    }

    const resultado = simularInvestimento(
        inicial, aporte, taxa, meses
    );

    alert(
        "SIMULADOR DE INVESTIMENTOS\n\n" +
        "Saldo final: R$ " +
        resultado.saldoFinal.toFixed(2) +
        "\nTotal investido: R$ " +
        resultado.totalInvestido.toFixed(2) +
        "\nRendimento obtido: R$ " +
        resultado.rendimento.toFixed(2)
    );
}


// DIVISOR DE DESPESAS

function ferramentaDespesas() {
    let total = 0;
    let despesa;
    let contador = 1;

    do {
        let valorPadrao = "";

        if (contador === 1) {
            valorPadrao = "150";
        } else if (contador === 2) {
            valorPadrao = "90";
        } else if (contador === 3) {
            valorPadrao = "60";
        } else {
            valorPadrao = "0";
        }

        despesa = Number(prompt(
            "Informe o valor da despesa " + contador +
            " (digite zero para finalizar):",
            valorPadrao
        ));

        if (!Number.isFinite(despesa) || despesa < 0) {
            alert("Informe um valor válido e não negativo.");
            despesa = -1;
        } else {
            total = total + despesa;
            if (despesa > 0) {
                contador++;
            }
        }

    } while (despesa !== 0);

    if (total === 0) {
        alert("Nenhuma despesa foi informada.");
        return;
    }

    const pessoas = Number(prompt(
        "Informe a quantidade de pessoas:",
        "3"
    ));

    if (!Number.isInteger(pessoas) || pessoas <= 0) {
        alert("Informe uma quantidade válida de pessoas.");
        return;
    }

    const valorPessoa = total / pessoas;

    alert(
        "DIVISOR DE DESPESAS\n\n" +
        "Total das despesas: R$ " + total.toFixed(2) +
        "\nQuantidade de pessoas: " + pessoas +
        "\nValor para cada pessoa: R$ " +
        valorPessoa.toFixed(2)
    );
}


// MENU PRINCIPAL

function iniciarCentral() {
    let opcao;

    do {
        opcao = prompt(
            "CENTRAL DE UTILIDADES\n\n" +
            "1 - Calculadora de Descontos\n" +
            "2 - Calculadora de Parcelas\n" +
            "3 - Simulador de Investimentos\n" +
            "4 - Divisor de Despesas\n" +
            "0 - Sair\n\n" +
            "Escolha uma opção:"
        );

        if (opcao === null) {
            break;
        }

        switch (opcao) {
            case "1":
                ferramentaDescontos();
                break;

            case "2":
                ferramentaParcelas();
                break;

            case "3":
                ferramentaInvestimentos();
                break;

            case "4":
                ferramentaDespesas();
                break;

            case "0":
                alert("Obrigado por utilizar a Central de Utilidades!");
                break;

            default:
                alert("Opção inválida! Escolha de 0 a 4.");
        }

    } while (opcao !== "0");
}
