# Soletrar Nome Manual

Função em TypeScript que soletra um nome inserindo hífens entre as letras.

## ✨ Demonstração

```typescript
const soletrarNomeManual = (nome: string): string => {
  let resultado: string = "";
  
  for (let i = 0; i < nome.length; i++){
    resultado += nome[i];

    // Adiciona o hífen apenas se não for a última letra
    if (i < nome.length - 1) {
      resultado += "-";
    }
  }
  return resultado;
};

console.log(soletrarNomeManual('Ingrid')); // Output: I-n-g-r-i-d
```

## 📋 Exemplos de Uso

| Entrada | Saída |
|---------|--------|
| `'Ingrid'` | `'I-n-g-r-i-d'` |
| `'João'` | `'J-o-ã-o'` |
| `'Ana'` | `'A-n-a'` |

## 🚀 Como Usar

```typescript
import { soletrarNomeManual } from './soletrarNomeManual';

console.log(soletrarNomeManual('SeuNomeAqui'));
```

## 🛠️ Tecnologias

- TypeScript
- JavaScript (ES6+)