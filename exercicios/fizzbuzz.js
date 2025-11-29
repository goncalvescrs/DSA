function FizzBuzz(entrada) {
  if (typeof entrada == "number") {
    if (entrada % 3 === 0 && entrada % 5 === 0) {
      return "FizzBuzz";
    } else if (entrada % 3 === 0) {
      return "Fizz";
    } else if (entrada % 5 === 0) {
      return "Buzz";
    } else {
      return entrada;
    }
  } else {
    return "Não é um número";
  }
}

const resultado = FizzBuzz(11);
console.log(resultado);
