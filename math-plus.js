"use strict";

export class MathPlus {
    /**
     * @param {number} value
     * @param {number} power 
     * @returns {number}
     */
    static root(value, power) {
        return Math.pow(value, 1 / power);
    }

    /**
     * 
     * @param {number[]} array 
     * @returns {number}
     */
    static mean(...array) {
        let total = 0;
        for (let i = 0; i < array.length; i++) {
            total += array[i];
        }

        return total / array.length;
    }

    /**
     * 
     * @param {number[]} array 
     * @returns {number}
     */
    static #meanArray(array) {
        let total = 0;
        for (let i = 0; i < array.length; i++) {
            total += array[i];
        }

        return total / array.length;
    }

    /**
     * 
     * @param {number[]} array 
     * @returns {number}
     */
    static median(...array) {
        if (array.length % 2 === 0) {
            return MathPlus.#meanArray([array[array.length / 2 - 1], array[array.length / 2]]);
        } else {
            return Math.floor(array[(array.length - 1) / 2]);
        }
    }

    /**
     * 
     * @param {number} number 
     * @returns {boolean}
     */
    static isSquare(number) {
        for (let i = 0; i < number; i++) {
            if (number / i === i) {
                return true;
            }
        }

        return false;
    }

    /**
     * 
     * @param {number[]} array 
     * @returns {number}
     */
    static geoMean(...array) {
        let total = 1;
        for (let i = 0; i < array.length; i++) {
            total *= array[i];
        }

        return Math.pow(total, 1 / array.length);
    }

    /**
     * 
     * @param {number} number 
     * @returns {number[]}
     */
    static factors(number) {
        let array = [];
        for (let i = 1; i < number; i++) {
            if (number % i === 0) {
                array.push(i);
            }
        }

        return array;
    }

    /**
     * 
     * @param {number} number 
     */
    static primeFactorization(number) {
        let array = [];

        for (let i = 2; i < number; i++) {
            if (number % i === 0) {
                array.push(i);
                number /= i;
                i = 2;
            }
        }

        array.push(number);
        array.sort();

        return array;
    }

    /**
     * 
     * @param {number} number 
     * @returns {string}
     */
    static convertToFraction(number) {
        for (let i = 1; i < Number.MAX_SAFE_INTEGER; i++) {
            if (number * i % 1 === 0) {
                return number * i + "/" + i;
            }
        }

        console.warn("Fraction is too large to compute. The decimal was returned.");
        return number.toString();
    }

    /**
     * 
     * @param {number} radical 
     * @returns {string}
     */
    static simpRadic(radical) {
        let radicalSquared = radical ** 2;

        for (let i = 1; i <= radicalSquared; i++) {
            if (radicalSquared / i === i) {
                return Math.sqrt(radicalSquared).toString();
            }
        }

        let squareFactors = [];
        let factors = MathPlus.factors(radicalSquared);
        for (let i = 0; i < factors.length; i++) {
            if (MathPlus.isSquare(factors[i])) {
                squareFactors.push(factors[i]);
            }
        }

        if (squareFactors.length === 1) {
            return Math.sqrt(radicalSquared).toString();
        }

        return Math.max.apply(null, squareFactors) + "√" + radicalSquared / Math.max.apply(null, squareFactors);
    }

    /**
     * 
     * @param {number} x 
     * @param {number} y 
     * @returns {number}
     */
    static hypotenuse(x, y) {
        return Math.sqrt(x ** 2 + y ** 2);
    }

    /**
     * 
     * @param {number} number 
     * @returns {Promise<number>}
     */
    static async factorial(number) {
        let total = 1;
        for (let i = 1; i <= number; i++) {
            total *= i;
            if (total > Number.MAX_SAFE_INTEGER) {
                console.warn(`Factorial is too large to compute. Factorial of the given number returned "Infinity".`);
                return Infinity;
            }
        }
        return total;
    }

    /**
     * 
     * @param {number} number 
     * @returns {number}
     */
    static toDegrees(number) {
        return number * 180 / Math.PI;
    }

    /**
     * 
     * @param {number} number 
     * @returns {number}
     */
    static toRadians(number) {
        return number * Math.PI / 180;
    }

    /**
     * @param {number} number 
     * @param {number} numberOfPlaces
     * @returns {number}
     */
    static roundToPlaces(number, numberOfPlaces) {
        return Math.round(number * (10 ** numberOfPlaces)) / (10 ** numberOfPlaces);
    }
}



