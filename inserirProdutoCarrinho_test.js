Feature('inserirProdutoCarrinho');

Scenario('Inserir um produto no carrinho',  ({ I }) => {
    I.amOnPage('https://www.kabum.com.br/')
    I.fillField('#inputBusca', 'JBL')
    I.pressKey('Enter')
    I.waitForText('Jbl Stage 220p Subwoofer Ativo 12" 300w Rms Bass Reflex Bivolt Preto', 10)
    I.click('Jbl Stage 220p Subwoofer Ativo 12" 300w Rms Bass Reflex Bivolt Preto')
    I.click('ADICIONAR AO CARRINHO')
    I.click('#linkCarrinhoHeader')
    I.waitForText('Parcelado no cartão, à vista ou PIX:', 10)
    I.click('#removerTodosProdutos')
    I.click('Sim')
    I.waitForText('O seu carrinho está vazio.', 10)
    I.click('Continuar comprando')
});
