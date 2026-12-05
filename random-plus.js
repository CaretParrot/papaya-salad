"use strict";

export class RandomPlus {
    /**
     * Returns a random integer between min and max. Setting maxInclusive true allows the function 
     * to generate the max value.
     * 
     * @param {number} min 
     * @param {number} max 
     * @returns {number}
     */
    static randomInteger(min, max, maxInclusive = false) {
        return maxInclusive ?
            Math.floor(Math.random() * (max - min)) + min :
            Math.floor(Math.random() * (max - min + 1)) + min;
    }

    /**
     * Generates a random floating point number between min (inclusive) and max (exclusive).
     * 
     * @param {number} min 
     * @param {number} max 
     * @returns {number}
     */
    static randomNumber(min, max) {
        return Math.random() * max + min;
    }

    /**
     * Returns a random card from a standard deck of 52 playing cards.
     * 
     * @returns {string}
     */
    static randomCard() {
        let randomCardNumber = this.randomInteger(1, 13);
        let randomSuit = this.randomInteger(1, 4);
        let convertedNumber;
        let convertedSuit;

        switch (randomCardNumber) {
            case 1:
                convertedNumber = "Ace";
                break;
            case 11:
                convertedNumber = "Jack";
                break;
            case 12:
                convertedNumber = "Queen";
                break;
            case 13:
                convertedNumber = "King";
                break;
            default:
                convertedNumber = randomCardNumber;
                break;
        }

        switch (randomSuit) {
            case 1:
                convertedSuit = "Spades";
                break;
            case 2:
                convertedSuit = "Diamonds";
                break;
            case 3:
                convertedSuit = "Clubs";
                break;
            case 4:
                convertedSuit = "Hearts";
                break;
            default:
                break;
        }

        return `${convertedNumber} of ${convertedSuit}`;
    }

    /**
     * Flips a coin and returns Heads or Tails, which an equal chance of both.
     * 
     * @returns {string}
     */
    static coinFlip() {
        return RandomPlus.randomInteger(0, 1) === 0 ? "Heads" : "Tails";
    }

    /**
     * Returns true or false randomly, with an equal chance of both.
     * 
     * @returns {boolean}
     */
    static booleanFlip() {
        return RandomPlus.randomInteger(0, 1) === 0 ? true : false;
    }
}