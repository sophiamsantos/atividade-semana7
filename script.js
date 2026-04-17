// Simulador Simples de Orçamento Pessoal

function lerNumero(mensagem) {
    let entrada = prompt(mensagem);
    let valor = Number(entrada);
    while (isNaN(valor) || entrada === null || entrada.trim() === "") {
        entrada = prompt("Valor inválido! Digite um número válido.\n" + mensagem);
        valor = Number(entrada);
    }
    return valor;
}

function executarSimulacao() {
    // 1. Dados iniciais
    const nome = prompt("Qual é o seu nome?") || "Usuário";
    const renda = lerNumero("Qual é a sua renda mensal? (R$)");

    let qtdDespesas = lerNumero("Quantas despesas deseja informar? (entre 1 e 5)");
    if (qtdDespesas < 1) {
        qtdDespesas = 1;
    } else if (qtdDespesas > 5) {
        qtdDespesas = 5;
    }
    qtdDespesas = Math.floor(qtdDespesas);

    // 3. Lançamento de despesas com for
    let totalDespesas = 0;
    for (let i = 1; i <= qtdDespesas; i++) {
        const valorDespesa = lerNumero("Informe o valor da Despesa " + i + ": (R$)");
        totalDespesas += valorDespesa;
    }

    // 4. Análise com if / else
    let mensagem;
    let classe;
    const sobra = renda - totalDespesas;

    if (totalDespesas > renda) {
        mensagem = "⚠️ Atenção: você gastou mais do que ganhou.";
        classe = "perigo";
    } else {
        if (sobra >= 0.3 * renda) {
            mensagem = "✅ Ótimo: boa margem de sobra.";
            classe = "ok";
        } else {
            mensagem = "🙂 Ok: dá para melhorar a sobra.";
            classe = "alerta";
        }
    }

    // 5. Saída final
    const resumoTexto =
        "===== RESUMO DO ORÇAMENTO =====\n" +
        "Nome: " + nome + "\n" +
        "Renda: R$ " + renda.toFixed(2) + "\n" +
        "Total de Despesas: R$ " + totalDespesas.toFixed(2) + "\n" +
        "Sobra: R$ " + sobra.toFixed(2) + "\n" +
        "Classificação: " + mensagem;

    alert(resumoTexto);
    console.log(resumoTexto);

    // Mostrar resultado na tela
    const lista = document.getElementById("lista-resultado");
    lista.innerHTML =
        "<li><strong>Nome:</strong> <span>" + nome + "</span></li>" +
        "<li><strong>Renda:</strong> <span>R$ " + renda.toFixed(2) + "</span></li>" +
        "<li><strong>Total de Despesas:</strong> <span>R$ " + totalDespesas.toFixed(2) + "</span></li>" +
        "<li><strong>Sobra:</strong> <span>R$ " + sobra.toFixed(2) + "</span></li>";

    const classificacao = document.getElementById("classificacao");
    classificacao.textContent = mensagem;
    classificacao.className = "classificacao " + classe;

    document.getElementById("resultado").classList.remove("oculto");
}

document.getElementById("iniciar").addEventListener("click", executarSimulacao);
