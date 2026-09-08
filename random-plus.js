"use strict";

export class RandomPlus {
    /**
     * 
     * @param {number} min 
     * @param {number} max 
     * @returns {number}
     */
    static randomInteger(min, max) {
        return Math.floor(Math.random() * (max + 1)) + min;
    }

    /**
     * 
     * @param {number} min 
     * @param {number} max 
     * @returns {number}
     */
    static randomNumber(min, max) {
        return Math.random() * max + min;
    }

    /**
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
     * @returns {string}
     */
    static coinFlip() {
        return RandomPlus.randomInteger(0, 1) === 0 ? "Heads" : "Tails";
    }

    /**
     * @returns {boolean}
     */
    static booleanFlip() {
        return RandomPlus.randomInteger(0, 1) === 0 ? true : false;
    }
}