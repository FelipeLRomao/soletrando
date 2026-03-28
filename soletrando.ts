const soletrando = (texto: string): string => {
  let resultado: string = '';

  for (let i = 0; i < texto.length; i++){
    resultado += texto[i];

    //Adicionando o hifen entre as letras, exceto para a última letra
    if(i < texto.length -1){
      resultado += '-';
    }
  }
  return resultado;
};

// Testando a função
console.log(soletrando('Hello')); // H-e-l-l-o
console.log(soletrando('Soletrando')); // S-o-l-e-t-r-a-n-d-o 
console.log(soletrando('TypeScript')); // T-y-p-e-S-c-r-i-p-t