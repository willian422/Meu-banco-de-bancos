fetch('dados.json')
  .then(res => res.json())
  .then(banco => {
    document.getElementById('imagem').innerHTML = banco[3].imagemProdutos.imagem001;
    document.getElementById('produto').innerHTML = banco[0].produtos.prod123;
    document.getElementById('preco').innerHTML = banco[2].preco.preco791;
    document.getElementById('vendedor').innerHTML = banco[1].vendedor.vend456;
    document.getElementById('nomedocliente').innerHTML = banco[4].nomedocliente.cliente001;
    document.getElementById('vendido').innerHTML = "Vendido";

    document.getElementById('imagem2').innerHTML = banco[3].imagemProdutos.imagem002;
    document.getElementById('produto2').innerHTML = banco[0].produtos.prod124;
    document.getElementById('preco2').innerHTML = banco[2].preco.preco790;
    document.getElementById('vendedor2').innerHTML = banco[1].vendedor.vend456;
    document.getElementById('nomedocliente2').innerHTML = banco[4].nomedocliente.cliente002;
    document.getElementById('vendido2').innerHTML = "Vendido";

    document.getElementById('imagem3').innerHTML = banco[3].imagemProdutos.imagem003;
    document.getElementById('produto3').innerHTML = banco[0].produtos.prod125;
    document.getElementById('preco3').innerHTML = banco[2].preco.preco789;
    document.getElementById('vendedor3').innerHTML = banco[1].vendedor.vend456;
    document.getElementById('nomedocliente3').innerHTML = banco[4].nomedocliente.cliente003;
    document.getElementById('vendido3').innerHTML = "Vendido";

    document.getElementById('imagem4').innerHTML = banco[3].imagemProdutos.imagem004;
    document.getElementById('produto4').innerHTML = banco[0].produtos.prod126;
    document.getElementById('preco4').innerHTML = banco[2].preco.preco788;
    document.getElementById('vendedor4').innerHTML = banco[1].vendedor.vend457;
    document.getElementById('nomedocliente4').innerHTML = banco[4].nomedocliente.cliente004;
    document.getElementById('vendido4').innerHTML = "Vendido";

    document.getElementById('imagem5').innerHTML = banco[3].imagemProdutos.imagem005;
    document.getElementById('produto5').innerHTML = banco[0].produtos.prod127;
    document.getElementById('preco5').innerHTML = banco[2].preco.preco787;
    document.getElementById('vendedor5').innerHTML = banco[1].vendedor.vend458;
    document.getElementById('nomedocliente5').innerHTML = banco[4].nomedocliente.cliente005;
    document.getElementById('vendido5').innerHTML = "Vendido";
  });
