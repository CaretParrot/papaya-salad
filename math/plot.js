import { Vector } from "./vector";

export class Plot {
    #element;
    /**
     * @type {Vector[]}
     */
    #vectors;
    #width;
    #height;
    #color;
    #lineWidth;
    #ctx;
    /**
     * @param {Element} parentElement 
     */
    constructor(parentElement, width = 300, height = 300, color = "white", lineWidth = 5) {
        this.#element = document.createElement("canvas");

        this.#vectors = [];
        this.#width = width;
        this.#height = height;
        this.#color = color;
        this.#lineWidth = lineWidth;

        this.#element.style.transform = "scaleY(-1)";
        this.#element.style.padding = "0";
        this.#ctx = /** @type {CanvasRenderingContext2D} */ (this.#element.getContext("2d"));

        if (this.#ctx === null) {
            throw "INIT_ERROR: Could not create paint context."
        }

        this.#ctx.lineWidth = this.#lineWidth;
        parentElement.appendChild(this.#element);
    }

    /**
     * @returns {number}
     */
    get width() {
        return this.#element.width;
    }

    /**
     * @param {number} width
     * @returns {void}
     */
    set width(width) {
        this.#element.width = width;
    }

    /**
     * @returns {number}
     */
    get height() {
        return this.#element.height;
    }

    /**
     * @param {number} height
     * @returns {void}
     */
    set height(height) {
        this.#element.height = height;
    }

    /**
     * @returns {Vector[]}
     */
    get vectors() {
        return this.#vectors;
    }

    /**
     * @param {Vector[]} vectors
     * @return {void}
     */
    set vectors(vectors) {
        this.#vectors = vectors;
        for (let i = 0; i < this.#vectors.length; i++) {
            this.#ctx.strokeStyle = this.#color;
            this.#ctx.lineWidth = this.#lineWidth;
            this.#ctx.beginPath();
            this.#ctx.moveTo(this.#vectors[i].coords[0][0], this.#vectors[i].coords[0][1]);
            this.#ctx.lineTo(this.#vectors[i].coords[1][0], this.#vectors[i].coords[1][1]);
            this.#ctx.stroke();
        }
    }

    clear() {
        this.#ctx.clearRect(0, 0, this.width, this.height);
    }
}