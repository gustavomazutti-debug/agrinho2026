
/**
 * Arquivo de inteligência e interatividade do portal AgroInfo
 * Desenvolvido seguindo padrões modernos de manipulação de DOM e consumo de APIs REST
 */

// Configuração do endpoint da API Java (Spring Boot)
const API_URL = 'http://localhost:8080/api/cotacoes';

// Executa as funções principais assim que o DOM estiver totalmente carregado
document.addEventListener('DOMContentLoaded', () => {
    carregarCotacoes();
    inicializarAnimacaoCards();
});

/**
 * Consome os dados da API Java e renderiza dinamicamente na tabela HTML
 */
async function carregarCotacoes() {
    const tabelaCorpo = document.querySelector('.table-cotacoes tbody');
    
    // Mostra um indicador de carregamento enquanto aguarda a API
    if (tabelaCorpo) {
        tabelaCorpo.innerHTML = `<tr><td colspan="4" style="text-align: center; color: var(--text-muted);">Atualizando cotações do mercado...</td></tr>`;
    }

    try {
        const resposta = await fetch(API_URL);
        
        if (!resposta.ok) {
            throw new Error(`Erro de rede: Código ${resposta.status}`);
        }

        const dados = await resposta.json();
        
        // Limpa o indicador de carregamento
        tabelaCorpo.innerHTML = '';

        // Renderiza cada linha vinda do backend Java
        dados.forEach(item => {
            const linha = criarLinhaTabela(item);
            tabelaCorpo.appendChild(linha);
        });

    } catch (erro) {
        console.error('Falha ao conectar com o backend Java:', erro);
        exibirMensagemErroTabela(tabelaCorpo);
    }
}

/**
 * Cria a estrutura de elementos HTML (Node) para uma linha da tabela
 */
function criarLinhaTabela(item) {
    const tr = document.createElement('tr');

    // Determina a classe CSS e o sinal visual com base na variação do mercado
    let classeVariacao = 'text-neutral';
    let sinal = '';

    if (item.variacao > 0) {
        classeVariacao = 'text-up';
        sinal = '+';
    } else if (item.variacao < 0) {
        classeVariacao = 'text-down';
    }

    // Formatação profissional de valores monetários e decimais
    const precoFormatado = item.precoMedio.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    const variacaoFormatada = `${sinal}${item.variacao.toFixed(1).replace('.', ',')}%`;

    tr.innerHTML = `
        <td><strong>${item.produto}</strong></td>
        <td>${item.unidade}</td>
        <td>${precoFormatado}</td>
        <td class="${classeVariacao}">${variacaoFormatada}</td>
    `;

    return tr;
}

/**
 * Fallback visual caso o servidor Java esteja offline ou ocorra erro de conexão
 */
function exibirMensagemErroTabela(elementoTabela) {
    if (elementoTabela) {
        elementoTabela.innerHTML = `
            <tr>
                <td colspan="4" style="text-align: center; color: var(--danger); padding: 20px;">
                    ⚠️ Sistema de cotações temporariamente indisponível. Exibindo dados locais offline.
                </td>
            </tr>
        `;
    }
}

/**
 * Adiciona interatividade suave e efeitos visuais nos cards de notícias
 */
function inicializarAnimacaoCards() {
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.borderColor = 'var(--secondary-color)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.borderColor = 'var(--primary-color)';
        });
    });
}
