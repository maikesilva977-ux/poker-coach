// js/engine/cards.js
// Define o que é uma carta. Este arquivo não mexe na tela.

// Naipes: espadas (s), copas (h), ouros (d) e paus (c).
// As letras vêm do inglês: spades, hearts, diamonds, clubs.
export const SUITS = Object.freeze([
  Object.freeze({ code: 's', symbol: '♠', name: 'espadas', color: 'black' }),
  Object.freeze({ code: 'h', symbol: '♥', name: 'copas', color: 'red' }),
  Object.freeze({ code: 'd', symbol: '♦', name: 'ouros', color: 'red' }),
  Object.freeze({ code: 'c', symbol: '♣', name: 'paus', color: 'black' }),
]);

// Valores: 2 a 14. O Ás vale 14 (na sequência A-2-3-4-5 ele também
// funciona como 1; isso será tratado no avaliador de mãos).
// "code" é a forma curta (T = dez). "label" é o que aparece na tela.
export const RANKS = Object.freeze([
  Object.freeze({ value: 2, code: '2', label: '2', name: 'Dois' }),
  Object.freeze({ value: 3, code: '3', label: '3', name: 'Três' }),
  Object.freeze({ value: 4, code: '4', label: '4', name: 'Quatro' }),
  Object.freeze({ value: 5, code: '5', label: '5', name: 'Cinco' }),
  Object.freeze({ value: 6, code: '6', label: '6', name: 'Seis' }),
  Object.freeze({ value: 7, code: '7', label: '7', name: 'Sete' }),
  Object.freeze({ value: 8, code: '8', label: '8', name: 'Oito' }),
  Object.freeze({ value: 9, code: '9', label: '9', name: 'Nove' }),
  Object.freeze({ value: 10, code: 'T', label: '10', name: 'Dez' }),
  Object.freeze({ value: 11, code: 'J', label: 'J', name: 'Valete' }),
  Object.freeze({ value: 12, code: 'Q', label: 'Q', name: 'Dama' }),
  Object.freeze({ value: 13, code: 'K', label: 'K', name: 'Rei' }),
  Object.freeze({ value: 14, code: 'A', label: 'A', name: 'Ás' }),
]);

// Cria uma carta. Exemplo: createCard(14, 's') é o Ás de espadas.
export function createCard(value, suitCode) {
  const rank = RANKS.find((r) => r.value === value);
  const suit = SUITS.find((s) => s.code === suitCode);
  if (!rank) throw new Error(`Valor de carta inválido: ${value}`);
  if (!suit) throw new Error(`Naipe inválido: ${suitCode}`);

  // Object.freeze impede que a carta seja alterada por engano.
  return Object.freeze({
    id: rank.code + suit.code, // ex.: "As"
    rank: rank.value, // ex.: 14
    suit: suit.code, // ex.: "s"
  });
}

// Transforma um texto em carta: "As", "Td", "7h".
export function parseCard(text) {
  if (typeof text !== 'string' || text.length !== 2) {
    throw new Error(`Carta inválida: ${text}`);
  }
  const rank = RANKS.find((r) => r.code === text[0].toUpperCase());
  if (!rank) throw new Error(`Carta inválida: ${text}`);
  return createCard(rank.value, text[1].toLowerCase());
}

// Texto para a tela: "A♠", "10♦".
export function cardLabel(card) {
  const rank = RANKS.find((r) => r.value === card.rank);
  const suit = SUITS.find((s) => s.code === card.suit);
  return rank.label + suit.symbol;
}

// Nome por extenso: "Ás de espadas".
export function cardName(card) {
  const rank = RANKS.find((r) => r.value === card.rank);
  const suit = SUITS.find((s) => s.code === card.suit);
  return `${rank.name} de ${suit.name}`;
}

// Cor da carta: "red" ou "black".
export function cardColor(card) {
  return SUITS.find((s) => s.code === card.suit).color;
}
