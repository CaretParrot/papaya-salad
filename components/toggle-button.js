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

customElements.define("toggle-button", ToggleButton, { extends: "button" });