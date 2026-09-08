"use strict";

export class PageGroup {
    #pageClass;
    #displayType;
    #currentPageId;
    #savePage;

    /**
     * @param {string} pageClass 
     * @param {string} displayType 
     * @param {string} initialPageId
     * @param {boolean} savePage
     */
    constructor(pageClass, displayType = "block", initialPageId = document.getElementsByClassName(pageClass)[0].id, savePage = true) {
        this.#pageClass = pageClass;
        this.#displayType = displayType;
        this.#currentPageId = initialPageId;
        this.#savePage = savePage;
        if (savePage) { 
            this.#currentPageId = localStorage.getItem(`${this.#pageClass}.savedPage`) || initialPageId;
        }
        
        this.changePage(this.#currentPageId);
    }

    /**
     * Changes the open page to the page specified in pageId.
     *
     * @param {string} pageId 
     * @returns {void}
     */
    changePage(pageId) {
        let selectedElement = document.getElementById(pageId);
        if (selectedElement == null) {
            throw "Could not find page.";
        }

        let allPages = /** @type {HTMLCollectionOf<HTMLElement>} */ (document.getElementsByClassName(this.#pageClass));

        for (let i = 0; i < allPages.length; i++) {
            allPages[i].style.display = "none";
            /** @type {HTMLElement} */ (document.getElementById(pageId)).classList.remove("open");
        }

        selectedElement.style.display = this.#displayType;
        selectedElement.classList.add("open");
        this.#currentPageId = pageId;

        if (this.#savePage) { 
            localStorage.setItem(`${this.#pageClass}.savedPage`, this.#currentPageId);
        }
    }
}