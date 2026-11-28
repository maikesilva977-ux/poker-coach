// js/engine/deck.js
// Monta o baralho, embaralha e distribui. Não mexe na tela.

import { RANKS, SUITS, createCard } from 'engine/cards';

const MAX_SEED = 0xffffffff; // maior número inteiro de 32 bits

// Cria as 52 cartas em ordem.
export function createOrderedCards() {
  const cards = [];
  for (const suit of SUITS) {
    for (const rank of RANKS) {
      cards.push(createCard(rank.value, suit.code));
    }
  }
  return cards;
}

// Sorteia uma semente nova usando o gerador seguro do navegador.
export function createSeed() {
  const box = new Uint32Array(1);
  crypto.getRandomValues(box);
  return box[0];
}

// Gerador de números "pseudoaleatórios" (algoritmo mulberry32).
// A mesma semente sempre produz a mesma sequência de números.
function createRandom(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return (t ^ (t >>> 14)) >>> 0; // inteiro de 0 até MAX_SEED
  };
}

// Sorteia um inteiro de 0 até limit - 1, sem favorecer nenhum número.
function randomBelow(next, limit) {
  const range = MAX_SEED + 1;
  const fairMax = range - (range % limit);
  let n = next();
  while (n >= fairMax) n = next();
  return n % limit;
}

// Embaralha pelo método Fisher-Yates. Devolve uma cópia:
// a lista original não é alterada.
export function shuffle(cards, seed) {
  if (!Number.isInteger(seed) || seed < 0 || seed > MAX_SEED) {
    throw new Error(`Semente inválida: ${seed}`);
  }
  const result = cards.slice();
  const next = createRandom(seed);
  for (let i = result.length - 1; i > 0; i--) {
    const j = randomBelow(next, i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// Cria um baralho embaralhado.
// Sem semente: sorteia uma. Com semente: repete a mesma ordem.
export function createDeck(seed = createSeed()) {
  const cards = shuffle(createOrderedCards(), seed);
  let position = 0; // próxima carta a sair

  return Object.freeze({
    seed,

    // Quantas cartas ainda restam.
    remaining() {
      return cards.length - position;
    },

    // Retira "count" cartas do topo e devolve uma lista.
    draw(count = 1) {
      if (!Number.isInteger(count) || count < 1) {
        throw new Error(`Quantidade inválida: ${count}`);
      }
      if (count > cards.length - position) {
        throw new Error('Não há cartas suficientes no baralho.');
      }
      const drawn = cards.slice(position, position + count);
      position += count;
      return drawn;
    },
  });
}
