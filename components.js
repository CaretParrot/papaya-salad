"use strict";

export class Database {
    #data;
    /**
     * @type {string[]}
     */
    #headerRow;

    constructor() {
        this.#data = new Array(new Array());
        this.#headerRow = [];
    }

    get data() {
        return this.#data;
    }

    get headerRow() {
        return this.#headerRow;
    }

    /**
     * @param {string} data
     * @returns {Promise<any[][]>}
     */
    async import(data, delimiter = ",", lineDelimiter = "\n") {
        this.#data = new Array(new Array());
        let temp = data.split(lineDelimiter);

        for (let i = 0; i < temp.length; i++) {
            this.#data[i] = temp[i].split(delimiter);
        }

        return this.data;
    }

    /**
     * @returns {number}
     */
    get rowCount() {
        return this.#data.length;
    }

    /**
     * @returns {number}
     */
    get columnCount() {
        let maxCount = 0;

        for (let i = 0; i < this.#data.length; i++) {
            if (this.#data[i].length > maxCount) {
                maxCount = this.#data[i].length;
            }
        }

        return maxCount;
    }

    /**
     * @returns {number[]}
     */
    get dimensions() {
        return [this.rowCount, this.columnCount];
    }

    /**
     * @param {File} file 
     * @returns {Promise<any[][]>}
     */
    async importFile(file, delimiter = ",", lineDelimiter = "\n") {
        this.#data = new Array(new Array());
        let fr = new FileReader();

        fr.onload = () => {
            this.import( /** @type {string} */(fr.result), delimiter, lineDelimiter);
        }

        fr.onerror = () => {
            throw "READ_ERROR: File could not be read.";
        }

        fr.readAsText(file);

        return this.data;
    }

    /**
     * @returns {string[]}
     */
    setHeaderRow() {
        this.#headerRow = this.#data[0];
        this.#data = this.#data.splice(1);
        return this.#headerRow;
    }

    /**
     * @param {number} col 
     * @returns 
     */
    getCol(col) {
        let array = [];

        for (let i = 0; i < this.data.length; i++) {
            array.push(this.data[i][col]);
        }

        return array;
    }

    /**
     * @param {number} col 
     * @param {any[]} array 
     */
    setCol(col, array) {
        for (let i = 0; i < this.data.length; i++) {
            this.data[i][col] = array[i];
        }
    }

    /**
     * @param {number} row 
     * @returns 
     */
    getRow(row) {
        return this.#data[row];
    }

    /**
     * @param {number} row 
     * @param {any[]} array 
     */
    setRow(row, array) {
        this.#data[row] = array;
    }
}

export class TableView extends HTMLElement {
    /**
     * @type {Database}
     */
    #db;
    /**
     * @type {string[]}
     */
    #types;
    static observedAttributes = ["db"];

    constructor() {
        super();
        this.#db = new Database();
        this.#types = [];
    }

    /**
     * @param {Database} db 
     * @param {string[]} types 
     */
    load(db, types) {
        this.#db = db;
        this.#types = types;
        if (types !== undefined) {
            this.#types = types;
        } else {
            this.#types = [];
            for (let i = 0; i < this.#db.getRow(0).length; i++) {
                this.#types.push("label");
            }
        }
        this.update();
    }

    async update() {
        this.innerHTML = "";
        for (let i = 0; i < this.#db.data.length; i++) {
            for (let j = 0; j < this.#db.data[i].length; j++) {
                let cell = document.createElement(this.#types[j]);
                cell.innerHTML = this.#db.data[i][j];
                this.appendChild(cell);
            }
        }
    }

    get formatting() {
        return this.#types;
    }

    set formatting(formatting) {
        this.#types = formatting;
    }

    /**
     * 
     * @param {string} name 
     * @param {Database} oldValue 
     * @param {Database} newValue 
     */
    attributeChangedCallback(name, oldValue, newValue) {
        console.log(newValue);

        switch (name) {
            case "db":
                this.load(newValue, []);
                break;
            default:
                break;
        }
    }
}

export class NavBar extends HTMLElement {
    static observedAttributes = ["links"];
    constructor() {
        super();
    }

    /**
     * @param {string} name 
     * @param {string} oldValue 
     * @param {string} newValue 
     */
    attributeChangedCallback(name, oldValue, newValue) {
        let linkList = [];
        if (name === "links") {
            linkList = JSON.parse(newValue);
            for (let i = 0; i < linkList.length; i++) {
                let newLink = document.createElement("a");
                newLink.href = `./${linkList[i]}.html`;
                newLink.innerHTML = (linkList[i][0].toUpperCase() + linkList[i].slice(1)).replace("-", " ");
                this.appendChild(newLink);
            }
        }
    }
}

export class ToggleButton extends HTMLButtonElement {
    static observedAttributes = ["on", "on-text", "off-text", "onclick"];

    constructor() {
        super();
    }

    connectedCallback() {
        this.getAttribute("on") === "true" ? this.innerHTML = this.getAttribute("on-text") || "" : this.innerHTML = this.getAttribute("off-text") || "";
        let thisElement = this;

        this.onclick = function () {
            if (thisElement.getAttribute("on") === "false") {
                thisElement.setAttribute("on", "true");
            } else {
                thisElement.setAttribute("on", "false");
            }
        }
    }

    /**
     * 
     * @param {string} name 
     * @param {string} oldValue 
     * @param {string} newValue 
     */
    attributeChangedCallback(name, oldValue, newValue) {
        switch (name) {
            case "on":
                this.getAttribute("on") === "true" ? this.innerHTML = this.getAttribute("on-text") || "" : this.innerHTML = this.getAttribute("off-text") || "";
                break;
            case "on-text":
                this.setAttribute("on-text", newValue);
                break;
            case "off-text":
                this.setAttribute("off-text", newValue);
                break;
            default:
                break;
        }
    }
}

export class Slideshow extends HTMLElement {
    static observedAttributes = ["display-type", "clickable"];

    /**
     * @type {any}
     */
    #slides;
    #currentSlide;
    #slideCount;
    #displayType;

    constructor() {
        super();
        this.#slides = undefined;
        this.#currentSlide = 0;
        this.#slideCount = 0;
        this.#displayType = "none";
    }

    get currentSlide() {
        return this.#currentSlide;
    }

    /**
     * 
     * @param {number} slideNumber 
     */
    set currentSlide(slideNumber) {
        for (let i = 0; i < this.#slideCount; i++) {
            this.#slides[i].style.display = "none";
        }

        /** @type {HTMLElement} */ (this.children[slideNumber]).style.display = this.#displayType;
        this.#currentSlide = slideNumber;
    }

    nextSlide() {
        this.#currentSlide >= this.#slideCount - 1 ? this.currentSlide = 0 : this.currentSlide++;
    }

    connectedCallback() {
        this.#slides = this.querySelectorAll("*");
        this.#slideCount = this.#slides.length;
        this.#displayType = this.getAttribute("display-type") || "block";
        this.currentSlide = 0;

        for (let i = 0; i < this.#slideCount; i++) {
            let slideshow = this;
            this.style.cursor = "pointer";
            if (this.getAttribute("disabled") != "true") {
                this.#slides[i].onclick = function () {
                    slideshow.nextSlide();
                }
            }
        }

        if (this.getAttribute("auto") == "true") {
            let slideshow = this;
            setInterval(function () {
                slideshow.nextSlide();
            }, +(this.getAttribute("delay") || 1000));
        }
    }
}

customElements.define("table-view", TableView);
customElements.define("nav-bar", NavBar);
customElements.define("toggle-button", ToggleButton, { extends: "button" });
customElements.define("slide-show", Slideshow);