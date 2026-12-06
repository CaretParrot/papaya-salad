import { Database } from "./database";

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

customElements.define("table-view", TableView);