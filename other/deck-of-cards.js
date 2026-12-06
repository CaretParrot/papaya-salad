export class DeckOfCards {
    /**
     * @type {string[]}
     */
    #cards;

    /**
     * @typedef {Object} DeckOfCardsStats
     * @property {number} count
     */

    /**
     * @type {DeckOfCardsStats}
     */
    #stats;

    static #cardValues = [
        "Ace", "Two", "Three", "Four",
        "Five", "Six", "Seven", "Eight",
        "Nine", "Ten", "Jack", "Queen", "King"
    ];

    static #cardSuits = ["Spades", "Diamonds", "Clubs", "Hearts"];

    constructor(sorted = true) {
        this.#cards = [];
        this.#stats = {
            count: 52
        };
        this.fill(sorted);
    }

    /**
     * Adds all of the standard 52 cards to the deck, shuffling them if specified. Updates the deck 
     * statistics.
     * 
     * @param {boolean} sorted 
     */
    fill(sorted = true) {
        this.#cards = [];
        this.#stats = {
            count: 52
        };

        for (let i = 0; i < DeckOfCards.#cardSuits.length; i++) {
            for (let j = 0; j < DeckOfCards.#cardValues.length; j++) {
                this.#cards.push(`${DeckOfCards.#cardValues[j]} of ${DeckOfCards.#cardSuits[i]}`);
            }
        }

        if (!sorted) {
            this.shuffle();
        }
    }

    /**
     * Shuffles all the cards randomly.
     */
    shuffle() {
        for (let i = this.#cards.length - 1; i > 0; i--) {
            let randomIndex = Math.floor(Math.random() * (i + 1));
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
        this.#stats.count = this.#cards.length;
        return this.#stats;
    }

    drawTop() {
        return this.#cards.shift();
    }

    drawBottom() {
        return this.#cards.pop();
    }
}