// src/abrigo-animais.js

class AbrigoAnimais {
  constructor() {
    this.animais = {
      'Rex': { tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
      'Mimi': { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
      'Fofo': { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      'Zero': { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
      'Bola': { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
      'Bebe': { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      'Loco': { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] }
    };
    
    this.brinquedosValidos = new Set(['RATO', 'BOLA', 'LASER', 'CAIXA', 'NOVELO', 'SKATE']);
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, animaisInput) {
    try {
      // Processar as entradas
      const brinquedos1 = brinquedosPessoa1.split(',').map(item => item.trim());
      const brinquedos2 = brinquedosPessoa2.split(',').map(item => item.trim());
      const animaisLista = animaisInput.split(',').map(item => item.trim());
      
      // Validar brinquedos
      this.validarBrinquedos(brinquedos1);
      this.validarBrinquedos(brinquedos2);
      
      // Validar animais
      this.validarAnimais(animaisLista);
      
      // Processar cada animal
      const resultado = [];
      const animaisAdotadosPessoa1 = [];
      const animaisAdotadosPessoa2 = [];
      
      // Primeiro processar animais normais (exceto Loco)
      const animaisNormais = animaisLista.filter(animal => animal !== 'Loco');
      const temLoco = animaisLista.includes('Loco');
      
      for (const nomeAnimal of animaisNormais) {
        const animal = this.animais[nomeAnimal];
        const brinquedosFavoritos = animal.brinquedos;
        
        const pessoa1PodeAdotar = this.pessoaPodeAdotar(brinquedos1, brinquedosFavoritos, animal.tipo);
        const pessoa2PodeAdotar = this.pessoaPodeAdotar(brinquedos2, brinquedosFavoritos, animal.tipo);
        
        if (pessoa1PodeAdotar && pessoa2PodeAdotar) {
          resultado.push(`${nomeAnimal} - abrigo`);
        } else if (pessoa1PodeAdotar && animaisAdotadosPessoa1.length < 3) {
          resultado.push(`${nomeAnimal} - pessoa 1`);
          animaisAdotadosPessoa1.push(nomeAnimal);
        } else if (pessoa2PodeAdotar && animaisAdotadosPessoa2.length < 3) {
          resultado.push(`${nomeAnimal} - pessoa 2`);
          animaisAdotadosPessoa2.push(nomeAnimal);
        } else {
          resultado.push(`${nomeAnimal} - abrigo`);
        }
      }
      
      // Processar Loco se estiver na lista
      if (temLoco) {
        const brinquedosFavoritosLoco = this.animais['Loco'].brinquedos;
        const pessoa1TemBrinquedosLoco = this.pessoaTemBrinquedos(brinquedos1, brinquedosFavoritosLoco);
        const pessoa2TemBrinquedosLoco = this.pessoaTemBrinquedos(brinquedos2, brinquedosFavoritosLoco);
        
        // Loco precisa de companhia e não se importa com ordem
        if (pessoa1TemBrinquedosLoco && animaisAdotadosPessoa1.length > 0 && animaisAdotadosPessoa1.length < 3) {
          resultado.push('Loco - pessoa 1');
        } else if (pessoa2TemBrinquedosLoco && animaisAdotadosPessoa2.length > 0 && animaisAdotadosPessoa2.length < 3) {
          resultado.push('Loco - pessoa 2');
        } else {
          resultado.push('Loco - abrigo');
        }
      }
      
      // Ordenar alfabeticamente
      resultado.sort();
      
      return { lista: resultado };
      
    } catch (error) {
      return { erro: error.message };
    }
  }

  validarBrinquedos(brinquedos) {
    const brinquedosVistos = new Set();
    
    for (const brinquedo of brinquedos) {
      if (brinquedo === '') continue; // Ignorar strings vazias
      if (!this.brinquedosValidos.has(brinquedo)) {
        throw new Error('Brinquedo inválido');
      }
      if (brinquedosVistos.has(brinquedo)) {
        throw new Error('Brinquedo inválido');
      }
      brinquedosVistos.add(brinquedo);
    }
  }

  validarAnimais(animais) {
    const animaisVistos = new Set();
    
    for (const animal of animais) {
      if (!this.animais[animal]) {
        throw new Error('Animal inválido');
      }
      if (animaisVistos.has(animal)) {
        throw new Error('Animal inválido');
      }
      animaisVistos.add(animal);
    }
  }

  pessoaPodeAdotar(brinquedosPessoa, brinquedosFavoritos, tipoAnimal) {
    // Para gatos: a pessoa deve mostrar TODOS os brinquedos na ordem exata
    if (tipoAnimal === 'gato') {
      let indexFavorito = 0;
      
      for (const brinquedo of brinquedosPessoa) {
        if (indexFavorito < brinquedosFavoritos.length && 
            brinquedo === brinquedosFavoritos[indexFavorito]) {
          indexFavorito++;
        }
      }
      
      return indexFavorito === brinquedosFavoritos.length;
    }
    
    // Para outros animais: a pessoa deve mostrar todos os brinquedos na ordem,
    // mas pode intercalar com outros brinquedos
    let indexFavorito = 0;
    
    for (const brinquedo of brinquedosPessoa) {
      if (indexFavorito < brinquedosFavoritos.length && 
          brinquedo === brinquedosFavoritos[indexFavorito]) {
        indexFavorito++;
      }
    }
    
    return indexFavorito === brinquedosFavoritos.length;
  }

  // Método auxiliar para o Loco - verifica apenas se a pessoa tem os brinquedos (sem ordem)
  pessoaTemBrinquedos(brinquedosPessoa, brinquedosFavoritos) {
    const brinquedosSet = new Set(brinquedosPessoa);
    return brinquedosFavoritos.every(brinquedo => brinquedosSet.has(brinquedo));
  }
}

export { AbrigoAnimais as AbrigoAnimais };
