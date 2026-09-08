"use strict";

export class Binder {
    #masterVal;
    #mapping;

    /**
     * @param {Map<HTMLElement, string>} mapping
     */
    constructor(mapping) {
        if (mapping === undefined || mapping.keys().next().value === undefined || mapping.values().next().value === undefined) {
            throw "Must list a mapping for a binder.";
        }

        // @ts-ignore
        this.#masterVal = mapping.keys().next().value[mapping.values().next().value];
        this.#mapping = mapping;

        mapping.forEach((property, element, map) => {
            element.oninput = () => {
                // @ts-ignore
                this.update(element[property]);
            }

            // @ts-ignore
            element[property] = this.#masterVal;
        });

    }

    /**
     * 
     * @param {string} value 
     */
    update(value) {
        this.#masterVal = value;

        this.#mapping.forEach((property, element, map) => {
            // @ts-ignore
            element[property] = this.masterVal;
        });
    }
}