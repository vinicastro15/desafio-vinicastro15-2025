# 🐾 Abrigo de Animais - Sistema de Adoção

Este projeto é um sistema para gerenciar a adoção de animais em um abrigo, onde pessoas podem adotar animais baseado nos brinquedos favoritos de cada animal.

## 📋 Funcionalidades

- **Validação de entradas**: Verifica se animais e brinquedos são válidos e não duplicados
- **Regras de adoção específicas**:
  - Gatos exigem ordem exata dos brinquedos
  - Outros animais permitem intercalação de brinquedos
  - Loco (jabuti) não precisa de ordem mas precisa de companhia
  - Limite de 3 animais por pessoa
- **Processamento inteligente**: Decide qual pessoa pode adotar cada animal
- **Saída ordenada**: Retorna resultados em ordem alfabética

## 🚀 Como executar

### Pré-requisitos
- Node.js (versão 14 ou superior)
- npm

### Instalação
```bash
npm install
```

### Executando testes
```bash
npm test
```

## 🧪 Exemplos de uso

### Caso válido
```javascript
const abrigo = new AbrigoAnimais();
const resultado = abrigo.encontraPessoas('RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo');
// Retorna: { lista: ['Fofo - abrigo', 'Rex - pessoa 1'] }
```

### Caso inválido
```javascript
const resultado = abrigo.encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu');
// Retorna: { erro: 'Animal inválido' }
```

## 🐶 Animais disponíveis

| Nome | Tipo | Brinquedos Favoritos |
|------|------|---------------------|
| Rex | cão | RATO, BOLA |
| Mimi | gato | BOLA, LASER |
| Fofo | gato | BOLA, RATO, LASER |
| Zero | gato | RATO, BOLA |
| Bola | cão | CAIXA, NOVELO |
| Bebe | cão | LASER, RATO, BOLA |
| Loco | jabuti | SKATE, RATO |

## 🧸 Brinquedos válidos

- RATO
- BOLA
- LASER
- CAIXA
- NOVELO
- SKATE

```

## 🔧 Tecnologias utilizadas

- **Node.js**: Ambiente de execução JavaScript
- **Jest**: Framework de testes
- **ES6 Modules**: Sistema de módulos JavaScript

## 📝 Regras de negócio

1. **Gatos**: Exigem ordem exata dos brinquedos
2. **Outros animais**: Permitem intercalação de brinquedos
3. **Loco**: Não precisa de ordem, mas precisa de companhia
4. **Conflito**: Se ambas pessoas podem adotar, animal fica no abrigo
5. **Limite**: Máximo de 3 animais por pessoa
6. **Validação**: Animais e brinquedos devem ser válidos e únicos



## 🐛 Reportar problemas

Se encontrar algum problema, por favor abra uma issue no GitHub com detalhes do erro e steps para reproduzir.

---

Desenvolvido para o desafio técnico de adoção de animais!