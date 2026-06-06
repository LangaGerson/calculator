let telaresultado= document.getElementById("resultado")
let telahistorico= document.getElementById("historico")
let numeroAnterior="";
let operador="";
document.querySelector(".area-button").addEventListener("click",function(event){
    if(event.target.tagName !== "BUTTON") return;

    if(event.target.classList.contains("opt")){
            numeroAnterior=telaresultado.innerHTML;
            operador=event.target.textContent;
            telahistorico.innerHTML=numeroAnterior +" "+ operador + " ";
            telaresultado.innerHTML="";
            return;
        }
            if(event.target.classList.contains("igual")){
            let num1=Number(numeroAnterior);
            let num2=Number(telaresultado.innerHTML);
            let res=0;
            if(operador === "+"){res = num1 + num2}
            else if(operador === "–"){ res = num1 - num2}
            else if(operador === "×"){res = num1 * num2}
            else if(operador === "÷"){res = num1 / num2}
            else if(operador === "%"){res = (num1 * num2)/100}
            telahistorico.innerHTML += num2 +" "+ "="
            let resultadoFormatado = Number(res.toFixed(2));
            telaresultado.innerHTML= resultadoFormatado
            return;
        }
           telaresultado.innerHTML += event.target.textContent
        if(event.target.classList.contains("limpar")){
            numeroAnterior="";
            operador="";
            telaresultado.innerHTML="";
            telahistorico.innerHTML="";
        }
})
