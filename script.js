class Atleta {
  constructor(nome, idade, peso, altura, notas) {
    this.nome = nome;
    this.idade = idade;
    this.peso = peso;
    this.altura = altura;
    this.notas = notas;
  }

  calculaCategoria() {
    let categoria = "";
    if (this.idade < 0) {
      categoria = "Categoria inválida";
      return categoria;
    } else if (this.idade >= 16 && this.idade <= 30) {
      categoria = "Adulto";
      return categoria;
    } else if (this.idade == 14 || this.idade == 15) {
      categoria = "Intermediário";
      return categoria;
    } else if (this.idade == 12 || this.idade == 13) {
      categoria = "Juvenil";
      return categoria;
    } else if (this.idade >= 9 && this.idade <= 11) {
      categoria = "Infantil";
      return categoria;
    } else {
      categoria = "Sem categoria";
      return categoria;
    }
  }

  calculaIMC() {
    let imc = (this.peso / this.altura ** 2).toFixed(2);
    return imc
  }
 calculaMediaValida() {
  const notas = [...this.notas].sort((a, b) => a - b);
  const notasCortadas = notas.slice(1, notas.length - 1);

  const soma = notasCortadas.reduce((acc, n) => acc + n, 0);
  return soma / notasCortadas.length;
}
  obtemNomeAtleta() {
    return this.nome;
  }
  obtemIdadeAtleta() {
    return this.idade;
  }

  obtemPesoAtleta() {
    return this.peso;
  }
  obtemNotasAtleta() {
    return this.notas;
  }
  obtemCategoria() {
    const categoria = this.calculaCategoria();
    return categoria;
  }

  obtemIMC() {
    let imc = this.calculaIMC();
    return imc;
  }

  obtemMediaValida() {
    let media = this.calculaMediaValida();
    return media;
  }
}

const atleta = new Atleta("Lucas", 25, 58, 1.75, [10, 9, 8, 5, 4])
console.log("IMC:", atleta.imc);
console.log("Categoria:", atleta.categoria);
console.log("Média válida:", atleta.mediaValida);