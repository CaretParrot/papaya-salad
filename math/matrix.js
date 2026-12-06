export class Matrix {
    /**
     * @type {number[][]}
     */
    #values;

    constructor(m = 2, n = 2) {
        this.#values = new Array(new Array());

        for (let i = 0; i < m; i++) {
            this.#values[i] = [];
            for (let j = 0; j < n; j++) {
                if (i === j) {
                    this.#values[i].push(1);
                } else {
                    this.#values[i].push(0);
                }
            }
        }
    }

    get m() {
        return this.#values.length;
    }

    get n() {
        return this.#values[0].length;
    }

    get matrix() {
        return this.#values;
    }

    set matrix(values) {
        if (values.length !== this.m || values[0].length !== this.n) {
            throw `INVALID_INPUT: Matrix input must be ${this.m}×${this.n}.`;
        }

        this.#values = values;
    }

    /**
     * 
     * @param {number} row 
     * @param {number} column 
     * @returns {number}
     */
    getValue(row, column) {
        return this.#values[row - 1][column - 1];
    }

    /**
     * @param {number} index 
     * @returns {number[]}
     */
    getRow(index) {
        if (index > this.m || index < 1) {
            throw "INVALID_INDEX: Index is too large or small. Please note that matrices do not use zero-indexing.";
        }

        return this.#values[index - 1];
    }

    /**
     * @param {number} index 
     * @returns {number[]}
     */
    getColumn(index) {
        if (index > this.n || index < 1) {
            throw "INVALID_INDEX: Index is too large or small. Please note that matrices do not use zero-indexing.";
        }

        let columnOutput = [];
        for (let i = 0; i < this.m; i++) {
            columnOutput.push(this.#values[i][index - 1]);
        }

        return columnOutput;
    }

    /**
     * @param {number} row 
     * @param {number} scale 
     * @returns {number[]}
     */
    scaleRow(row, scale) {
        if (row > this.m || row < 1) {
            throw "INVALID_INDEX: Index is too large or small. Please note that matrices do not use zero-indexing.";
        }

        for (let i = 1; i <= this.n; i++) {
            this.setValue(row, i, this.getValue(row, i) * scale);
        }

        return this.getRow(row);
    }

    /**
     * @param {number} index1 
     * @param {number} index2
     * @returns {Matrix}
     */
    swapRows(index1, index2) {
        if (index1 > this.m || index1 < 1 || index2 > this.m || index2 < 1) {
            throw "INVALID_INDEX: Index is too large or small. Please note that matrices do not use zero-indexing.";
        }

        let temp = JSON.parse(JSON.stringify(this.#values[index1 - 1]));
        this.#values[index1 - 1] = this.#values[index2 - 1];
        this.#values[index2 - 1] = temp;

        return this;
    }

    /**
     * @param {number} index1 
     * @param {number} scale 
     * @param {number} index2 
     * @return {Matrix}
     */
    addMultipleOfRow(index1, scale, index2) {
        if (index1 > this.m || index1 < 1 || index2 > this.m || index2 < 1) {
            throw "INVALID_INDEX: Index is too large or small. Please note that matrices do not use zero-indexing.";
        }

        let temp = JSON.parse(JSON.stringify(this.getRow(index1)));

        for (let i = 0; i < this.n; i++) {
            temp[i] *= scale;
            this.setValue(index2, i + 1, this.getValue(index2, i + 1) + temp[i]);
        }

        return this;
    }

    /**
     * @param {number} row 
     * @param {number} column 
     * @param {number} value 
     */
    setValue(row, column, value) {
        if (row > this.m || row < 1 || column > this.n || column < 1) {
            throw "INVALID_INDEX: Index is too large or small. Please note that matrices do not use zero-indexing.";
        }

        this.#values[row - 1][column - 1] = value;
    }

    /**
     * @returns {Promise<Matrix>}
     */
    async echelonForm() {
        this.optimizeRowOrder();

        let i = 1;
        let minDim = Math.min(this.m, this.n);

        for (i = 1; i <= minDim; i++) {
            if (this.getValue(i, i) !== 0) {
                this.scaleRow(i, 1 / this.getValue(i, i));
            }

            for (let j = i + 1; j <= this.m; j++) {
                this.addMultipleOfRow(i, -this.getValue(j, i), j);
            }
        }

        for (i -= 1; i > 1; i--) {
            for (let j = i - 1; j >= 1; j--) {
                this.addMultipleOfRow(i, -this.getValue(j, i), j);
            }
        }

        this.moveZeroVectors();

        return this;
    }

    optimizeRowOrder() {
        let maximum = this.getValue(1, 1);
        let maxIndex = 0;

        for (let i = 1; i <= this.m; i++) {
            if (this.getValue(i, 1) > maximum) {
                maximum = this.getValue(i, 1);
                maxIndex = i;
            }
        }

        this.swapRows(1, maxIndex);
    }

    /**
     * @param {number} row 
     */
    isZeroVector(row) {
        for (let i = 1; i <= this.n; i++) {
            if (this.getValue(row, i) !== 0) {
                return false;
            }
        }

        return true;
    }

    /**
     * @returns {void}
     */
    moveZeroVectors() {
        for (let i = 1; i <= this.m; i++) {
            if (this.isZeroVector(i)) {
                this.matrix.splice(i - 1, 1);
                let newVector = [];

                for (let i = 0; i < this.n; i++) {
                    newVector.push(0);
                }

                this.matrix.push(newVector);
            }
        }
    }
}