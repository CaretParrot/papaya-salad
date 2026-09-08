"use strict";

import { RandomPlus } from "./random-plus.js";

export class DeckOfCards {
    #cards;
    /**
     * @type {object}
     */
    #stats;

    static #values = [
        "Ace", "Two", "Three", "Four",
        "Five", "Six", "Seven", "Eight",
        "Nine", "Ten", "Jack", "Queen", "King"
    ];

    static #suits = ["Spades", "Diamonds", "Clubs", "Hearts"];

    constructor(sorted = true) {
        this.#cards = [];
        this.#stats = {};
        // @ts-expect-error
        this.#stats["count"] = 52;

        for (let i = 0; i < DeckOfCards.#suits.length; i++) {
            for (let j = 0; j < DeckOfCards.#values.length; j++) {
                this.#cards.push(`${DeckOfCards.#values[j]} of ${DeckOfCards.#suits[i]}`);
            }
        }

        if (!sorted) {
            this.shuffle();
        }
    }

    shuffle() {
        for (let i = this.#cards.length - 1; i > 0; i--) {
            let randomIndex = RandomPlus.randomInteger(0, i + 1);
            let temp = this.#cards[i];
            this.#cards[i] = this.#cards[randomIndex];
            this.#cards[randomIndex] = temp;
        }

        return this.#cards;
    }

    get cards() {
        return this.#cards;
    }

    get top() {
        return this.#cards[0];
    }

    get bottom() {
        return this.#cards.at(-1);
    }

    get stats() {
        // @ts-ignore
        this.#stats["count"] = this.#cards.length;
        return this.#stats;
    }

    drawTop() {
        return this.#cards.shift();
    }
}