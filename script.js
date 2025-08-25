// criar json


var json1 = `{
"produto1": "egeo dolce",
"marca1": "oboticario",
"preco1": "R$ 154,90",
"imagem1": "<img src='img/shopping.webp' width='300px'>",
"link1": "https://www.boticario.com.br/"
}`

var json2 = `{
"produto2": "Princess",
"marca2": "Zirconia",
"preco2": "R$ 120,00",
"imagem2": "<img src='img/princess-zirconia-prive-perfume-feminino-edp--1-.webp'width='300px'>",
"link2": "https://www.lefrance.com.br/zirconia/?srsltid=AfmBOoopXYzImeYWmJ-tcoGUvNSThKwGPS8JDCW-0dYAs5dd3wmO0xUd"
}`

var json3 = `{
"produto3": "Bohemian",
"marca3": "ZARA",
"preco3": "R$ 200,00",
"imagem3": "<img src='img/o.74198.jpg'width='300px'>",
"link3": "https://www.zara.com/br/"
}`

//converter o texto string para json
var dados1 = JSON.parse(json1)
var dados2 = JSON.parse(json2)
var dados3 = JSON.parse(json3)


//front- end
//function loja1() {
    //document.getElementById('imagem').innerHTML = dados1.imagem
    //document.getElementById('link').innerHTML = link
//}

//function loja2() {
    //document.getElementById('imagem').innerHTML = dados1.imagem
    //document.getElementById('link').innerHTML = link
//}

function apertar1() {
    document.getElementById('imagem').innerHTML = dados1.imagem1
    document.getElementById('link').innerHTML = dados1.link1
    document.getElementById('marca').innerHTML = dados1.marca1
    document.getElementById('produto').innerHTML = dados1.produto1
    document.getElementById('preco').innerHTML = dados1.preco1


}

function apertar2() {
    document.getElementById('imagem').innerHTML = dados2.imagem2
    document.getElementById('link').innerHTML = dados2.link2
    document.getElementById('marca').innerHTML = dados2.marca2
    document.getElementById('produto').innerHTML = dados2.produto2
    document.getElementById('preco').innerHTML = dados2.preco2
}

function apertar3() {
    document.getElementById('imagem').innerHTML = dados3.imagem3
    document.getElementById('link').innerHTML = dados3.link3
    document.getElementById('marca').innerHTML = dados3.marca3
    document.getElementById('produto').innerHTML = dados3.produto3
    document.getElementById('preco').innerHTML = dados3.preco3   
    
}


