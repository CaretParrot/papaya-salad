export class MathFunction {
    #expression;
    #variable;
    #rounding;
    #d;

    /**
     * @param {string} expression 
     * @param {string} variable 
     * @param {number} rounding
     * @param {number} d
     */
    constructor(expression, variable, rounding = 5, d = 10 ** -3) {
        this.#expression = expression;
        this.#variable = variable;
        this.#rounding = rounding;
        this.#d = d;
    }

    /**
     * @param {number} number 
     * @returns {number}
     */
    roundToPlaces(number) {
        return Math.round(number * (10 ** this.#rounding)) / (10 ** this.#rounding);
    }

    /**
     * @param {number} number 
     * @param {number} numberOfPlaces
     * @returns {number}
     */
    static roundToPlaces(number, numberOfPlaces) {
        return Math.round(number * (10 ** numberOfPlaces)) / (10 ** numberOfPlaces);
    }

    /**
     * 
     * @param {number} inputVal 
     * @returns {number}
     */
    evaluate(inputVal) {
        return this.roundToPlaces(Function(`return ${this.#expression.replace(new RegExp(this.#variable, "g"), inputVal.toString())};`)());
    }

    /**
     * 
     * @param {number} inputVal 
     * @returns {number}
     */
    derivative(inputVal) {
        return this.roundToPlaces((this.evaluate(inputVal + this.#d) - this.evaluate(inputVal)) / this.#d);
    }

    /**
     * @param {number} lowerBound 
     * @param {number} upperBound 
     * @returns {Promise<number>}
     */
    async integral(lowerBound, upperBound) {
        let sum = 0;
        if (lowerBound < upperBound) {
            for (let i = lowerBound; i <= upperBound - this.#d; i += this.#d) {
                sum += (1 / 2) * (this.evaluate(i) + this.evaluate(i + this.#d)) * (this.#d);
            }

            return this.roundToPlaces(sum);
        } else if (lowerBound > upperBound) {
            for (let i = upperBound; i <= lowerBound - this.#d; i += this.#d) {
                sum += (1 / 2) * (this.evaluate(i) + this.evaluate(i + this.#d)) * (this.#d);
            }

            return -this.roundToPlaces(sum);
        } else {
            return 0;
        }
    }

    /**
     * 
     * @param {number} lowerBound 
     * @param {number} upperBound 
     * @returns {Promise<number>}
     */
    async summation(lowerBound, upperBound) {
        let sum = 0;
        if (lowerBound >= upperBound) {
            console.error("Upper bound must be greater than lower bound.");
            return 0;
        } else if (lowerBound % 1 !== 0 || upperBound % 1 !== 0) {
            console.error("Summation bounds must be integers.");
            return 0;
        } else {
            for (let i = lowerBound; i <= upperBound; i++) {
                sum += Function(`return ${this.#expression.replace(new RegExp(this.#variable, "g"), i.toString())};`)();
            }
            return this.roundToPlaces(sum);
        }
    }

    /**
     * 
     * @param {number} lowerBound 
     * @param {number} upperBound 
     * @returns {Promise<number>}
     */
    async product(lowerBound, upperBound) {
        let product = 1;
        if (lowerBound >= upperBound) {
            console.error("Upper bound must be greater than lower bound.");
            return 0;
        } else if (lowerBound % 1 !== 0 || upperBound % 1 !== 0) {
            console.error("Summation bounds must be integers.");
            return 0;
        } else {
            for (let i = lowerBound; i <= upperBound; i++) {
                product *= Function(`return ${this.#expression.replace(new RegExp(this.#variable, "g"), i.toString())};`)();
            }
            return this.roundToPlaces(product);
        }
    }
}