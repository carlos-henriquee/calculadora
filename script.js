const painel = document.getElementById("painel");
const clear_button = document.getElementById("clear_button");
const backspace_button = document.getElementById("backspace_button");
const nums_arr = [1,2,3,4,5,6,7,8,9,0]
let painelPreview = "";
let str = "";
let primeiroValor;
let operation = "";
let segundoValor;


nums_arr.forEach((num)=>{
    let number = document.getElementById(`${num}`)
    number.addEventListener('click',()=>{
        str+=number.id
        painelPreview+=`${number.id}`
        painel.innerText = `${painelPreview}`
    })
})

function soma() {
    if(str==="" && painelPreview==="") {
        painelPreview = "+"
        str = painelPreview
        painel.innerText = `${painelPreview}`
    }
    else if(str.length>0 && operation==="") {
        operation = "+"
        primeiroValor = Number(str);
        str = ""
        painelPreview+="+"
        painel.innerText = `${painelPreview}`
    }  
}

function subtrair() {
    if(str==="" && painelPreview==="") {
        painelPreview = "-"
        str = painelPreview
        painel.innerText = `${painelPreview}`
    }
    else if(str.length>0 && operation==="") {
        operation = "-"
        primeiroValor = Number(str);
        str = ""
        painelPreview+="-"
        painel.innerText = `${painelPreview}`
    }
}

function dividir() {
    if(operation==="") {
        operation = "/"
        primeiroValor = Number(str);
        str = ""
        painelPreview+="÷"
        painel.innerText = `${painelPreview}`
    }
}

function multiplicar() {
    if(operation==="") {
        operation = "*"
        primeiroValor = Number(str);
        str = ""
        painelPreview+="x"
        painel.innerText = `${painelPreview}`
    }
}



clear_button.addEventListener('click',()=>{
    str = ""
    primeiroValor = ""
    segundoValor = ""
    operation = ""
    painelPreview = "";
    painel.innerText = `${painelPreview}`
})
backspace_button.addEventListener('click',()=>{
    if(painelPreview.length-1==="+"||"-"||"/"||"*") {
        operation = ""
    }
    painelPreview = painelPreview.slice(0,-1)
    str = painelPreview
    painel.innerText = painelPreview
    

})


function exibirResultado() {
    let resultado;
    segundoValor = Number(str);


    switch(operation) {
        case "+":
            resultado = primeiroValor+segundoValor;
            operation = ""
            str = resultado.toString()
            painelPreview = str
            painel.innerText = painelPreview;
            break;
        case "-":
            resultado = primeiroValor-segundoValor;
            operation = ""
            str = resultado.toString()
            painelPreview = str
            painel.innerText = painelPreview;
            break;
        case "*":
            resultado = primeiroValor*segundoValor;
            operation = ""
            str = resultado.toString()
            painelPreview = str
            painel.innerText = painelPreview
            break;
        case "/":
            resultado = primeiroValor/segundoValor;
            operation = ""
            str = resultado.toString()
            painelPreview = str
            painel.innerText = painelPreview
            break;
    }
}