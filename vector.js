export class Vector {
    #coords;

    /**
     * @param {number[]} tail 
     * @param {number[]} tip
     */
    constructor(tail, tip) {
        if (tail === undefined && tip === undefined) {
            throw "INIT_ERROR: Tip coordinates must be specified.";
        }

        for (let i = 0; i < tail.length; i++) {
            if (typeof tail[i] !== "number") {
                throw "INIT_ERROR: Coordinates are not numeric types.";
            }
        }

        if (tip === undefined) {
            tip = tail;
            tail = [0, 0, 0];
        } else {
            for (let i = 0; i < tip.length; i++) {
                if (typeof tip[i] !== "number") {
                    throw "INIT_ERROR: Coordinates are not numeric types.";
                }
            }
        }

        this.#coords = [tail, tip];
        this.update();
    }

    get coords() {
        return this.#coords;
    }

    set coords([tail, tip]) {
        this.#coords = [tail, tip];
    }

    /**
     * @return {void}
     */
    update() {
        if (this.#coords[0].length < 3) {
            for (let i = this.#coords[0].length; i < 3; i++) {
                this.#coords[0][i] = 0;
            }
        }

        if (this.#coords[1].length < 3) {
            for (let i = this.#coords[1].length; i < 3; i++) {
                this.#coords[1][i] = 0;
            }
        }
    }

    /**
     * @returns {number}
     */
    get magnitude() {
        return Math.pow((this.#coords[1][0] - this.#coords[0][0]) ** 2 + (this.#coords[1][1] - this.#coords[0][1]) ** 2 + (this.#coords[1][2] - this.#coords[0][2]) ** 2, 1 / 2);
    }

    /**
     * @returns {number}
     */
    get slope() {
        return (this.#coords[1][2] - this.#coords[0][2]) / (Math.pow((this.#coords[1][0] - this.#coords[0][0]) ** 2 + (this.#coords[1][1] - this.#coords[0][1]) ** 2, 1 / 2));
    }

    /**
     * @returns {number}
     */
    get theta() {
        return Math.atan((this.#coords[1][1] - this.#coords[0][1]) / (this.#coords[1][0] - this.#coords[0][0]));
    }

    /**
     * @returns {number}
     */
    get phi() {
        return (Math.PI / 2) - Math.atan(this.slope);
    }

    get isPositionVector() {
        for (let i = 0; i < this.#coords[0].length; i++) {
            if (this.#coords[0][i] !== 0) {
                return false;
            }
        }

        return true;
    }

    /**
     * @returns {Vector}
     */
    getUnitVector() {
        let tempVector = this.getPositionVector();
        let magnitude = tempVector.magnitude;

        for (let i = 0; i < tempVector.coords.length; i++) {
            tempVector.coords[1][i] /= magnitude;
        }

        return new Vector(this.#coords[0], [this.#coords[0][0] + tempVector.#coords[1][0], this.#coords[0][1] + tempVector.#coords[1][1], this.#coords[0][2] + tempVector.#coords[1][2]]);
    }

    /**
     * @returns {Vector}
     */
    getPositionVector() {
        return new Vector([0, 0, 0], [this.#coords[1][0] - this.#coords[0][0], this.#coords[1][1] - this.#coords[0][1], this.#coords[1][2] - this.#coords[0][2]]);
    }

    /**
     * @param {Vector} vector1 
     * @param {Vector} vector2
     */
    static dot(vector1, vector2) {
        let posVector1;
        let posVector2;

        if (!vector1.isPositionVector || !vector2.isPositionVector) {
            console.warn("Vectors were converted into position vectors before calculation.");
        }

        posVector1 = vector1.getPositionVector();
        posVector2 = vector2.getPositionVector();

        return posVector1.coords[1][0] * posVector2.coords[1][0] + posVector1.coords[1][1] * posVector2.coords[1][1] + posVector1.coords[1][2] * posVector2.coords[1][2];
    }

    /**
     * @param {Vector} vector1 
     * @param {Vector} vector2 
     */
    static cross(vector1, vector2) {
        let posVector1;
        let posVector2;

        if (!vector1.isPositionVector || !vector2.isPositionVector) {
            console.warn("Vectors were converted into position vectors before calculation.");
        }

        posVector1 = vector1.getPositionVector();
        posVector2 = vector2.getPositionVector();

        return new Vector([0, 0, 0], [(posVector1.coords[1][1] * posVector2.coords[1][2]) - (posVector1.coords[1][2] * posVector2.coords[1][1]), (posVector1.coords[1][2] * posVector2.coords[1][0]) - (posVector1.coords[1][0] * posVector2.coords[1][2]), (posVector1.coords[1][0] * posVector2.coords[1][1]) - (posVector1.coords[1][1] * posVector2.coords[1][0])]);
    }
}