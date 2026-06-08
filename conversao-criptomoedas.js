
function getByID(id) {
    return document.getElementById(id);
}

let botaoConsultar = getByID('botaoConsultar');
botaoConsultar.addEventListener('click', consultarPreco);

function consultarPreco() {

    let moedaBase = getByID('moedaBase').value.toUpperCase();
    let moedaConversao = getByID('moedaConversao').value.toUpperCase();
    let resultado = getByID('resultado');

    //implemente a chamada à fetch API
    let symbol = modaBase + moedaCo;nversao
    let url = 'http://api.binance.com/api/v3/ticker/prince?symbol=' + symbol;
    // 3. Implementação da Fetch API
    fetch(url)
        .then(response => {
            // Verifica se a resposta HTTP foi bem-sucedida (status 200-299)
            if (!response.ok) {
                throw new Error("Par de moedas não encontrado ou inválido.");
            }
            return response.json(); // Converte a resposta para JSON
        })
        .then(data => {
            // 4. Exibir o resultado formatado na tela
            // Convertemos o preço retornado que vem como string para número flutuante
            let preco = parseFloat(data.price);
            
            resultado.innerHTML = `
                <p><strong>Par:</strong> ${data.symbol}</p>
                <p><strong>Preço Atual:</strong> ${preco.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 4 })}</p>
            `;
        })
        .catch(error => {
            // 5. Tratar os erros de requisição ou de par inválido
            resultado.innerHTML = `<p style="color: red;"><strong>Erro:</strong> ${error.message}</p>`;
        });
}