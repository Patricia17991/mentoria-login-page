//Uma função em JavaScript é como uma máquina: você dá uma entrada (parâmetros), ela processa essa informação e te entrega um resultado (retorno).


// 1. Declaração da função
function calcularArea(largura, altura) {
    // 2. O que a função faz
    const area = largura * altura;
    
    // 3. O resultado que ela "devolve"
    return area;
}

// 4. Chamando (executando) a função
let resultado = calcularArea(5, 10);

console.log(resultado); // Exibe: 50 (equivale ao print no python)

//Anatomia da Função

//    function: Palavra-chave que avisa ao JS: "Vou criar uma função!".

 //   calcularArea: O nome da função (escolha nomes que expliquem o que ela faz).

 //   (largura, altura): São os parâmetros (as informações que a função precisa para trabalhar).

  //  return: É a saída. Sem o return, a função processa as coisas mas "guarda para ela", não devolvendo nada para quem a chamou.