/******/ (() => { // webpackBootstrap
/******/    "use strict";
/******/    var __webpack_modules__ = ({

/***/ "./src/index.scss":
/*!************************!*\
  !*** ./src/index.scss ***!
  \************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

                __webpack_require__.r(__webpack_exports__);
                // extracted by mini-css-extract-plugin


                /***/
            }),

/***/ "./src/message/message.ts":
/*!********************************!*\
  !*** ./src/message/message.ts ***!
  \********************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


                Object.defineProperty(exports, "__esModule", ({ value: true }));
                exports.renderMessage = renderMessage;
                exports.showMessageInput = showMessageInput;
                exports.handleInputKeyDown = handleInputKeyDown;
                exports.removeMessageInput = removeMessageInput;
                var utils_1 = __webpack_require__(/*! ../utils */ "./src/utils.ts");
                var message_input_html_1 = __webpack_require__(/*! ../views/message-input.html */ "./src/views/message-input.html");
                function renderMessage(message) {
                    var container = document.getElementById("message-wrapper");
                    if (!container)
                        return;
                    var parentDiv = document.createElement("div");
                    parentDiv.className = "message-container--".concat(message.sender);
                    container.appendChild(parentDiv);
                    var div = document.createElement("div");
                    div.className = "message message--".concat(message.sender);
                    div.textContent = message.text;
                    parentDiv.appendChild(div);
                    setTimeout(function () { return scrollToBottom(container); }, 0);
                }
                function showMessageInput() {
                    var container = document.getElementById("message-wrapper");
                    if (!container)
                        return;
                    (0, utils_1.renderHtmlTemplate)(message_input_html_1.default, "message-wrapper");
                    setTimeout(function () { return scrollToBottom(container); }, 0);
                }
                function handleInputKeyDown(event) {
                    var input = event.target;
                    if (event.key === "Enter" && input.value.trim() !== "") {
                        var messageText = input.value.trim();
                        renderMessage({ text: messageText, sender: "user" });
                        input.value = "";
                        removeMessageInput();
                    }
                }
                function removeMessageInput() {
                    var container = document.getElementById("message-wrapper");
                    if (!container)
                        return;
                    var inputContainer = document.getElementById("message-input");
                    if (inputContainer) {
                        container.removeChild(inputContainer);
                    }
                }
                function scrollToBottom(container) {
                    requestAnimationFrame(function () {
                        container.scrollTo({
                            top: container.scrollHeight,
                            behavior: "smooth",
                        });
                    });
                }


                /***/
            }),

/***/ "./src/utils.ts":
/*!**********************!*\
  !*** ./src/utils.ts ***!
  \**********************/
/***/ ((__unused_webpack_module, exports) => {


                Object.defineProperty(exports, "__esModule", ({ value: true }));
                exports.renderHtmlTemplate = renderHtmlTemplate;
                function renderHtmlTemplate(template, id) {
                    var wrapper = document.getElementById(id);
                    if (wrapper) {
                        var newElement = document.createElement("div");
                        newElement.innerHTML = template;
                        wrapper.appendChild(newElement.firstElementChild);
                    }
                }


                /***/
            }),

/***/ "./src/views/message-input.html":
/*!**************************************!*\
  !*** ./src/views/message-input.html ***!
  \**************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

                __webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
                    /* harmony export */
                });
                // Module
                var code = `<div id="message-input" class="message-container--user">
    <input
        type="text"
        class="message message--user"
        onkeydown="handleInputKeyDown(event)"
    />
</div>
`;
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (code);

                /***/
            })

        /******/
    });
/************************************************************************/
/******/    // The module cache
/******/    var __webpack_module_cache__ = {};
/******/
/******/    // The require function
/******/    function __webpack_require__(moduleId) {
/******/        // Check if module is in cache
/******/        var cachedModule = __webpack_module_cache__[moduleId];
/******/        if (cachedModule !== undefined) {
/******/            return cachedModule.exports;
            /******/
        }
/******/        // Create a new module (and put it into the cache)
/******/        var module = __webpack_module_cache__[moduleId] = {
/******/            // no module.id needed
/******/            // no module.loaded needed
/******/            exports: {}
            /******/
        };
/******/
/******/        // Execute the module function
/******/        __webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/
/******/        // Return the exports of the module
/******/        return module.exports;
        /******/
    }
/******/
/************************************************************************/
/******/    /* webpack/runtime/define property getters */
/******/    (() => {
/******/        // define getter functions for harmony exports
/******/        __webpack_require__.d = (exports, definition) => {
/******/            for (var key in definition) {
/******/                if (__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/                    Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
                    /******/
                }
                /******/
            }
            /******/
        };
        /******/
    })();
/******/
/******/    /* webpack/runtime/hasOwnProperty shorthand */
/******/    (() => {
/******/        __webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
        /******/
    })();
/******/
/******/    /* webpack/runtime/make namespace object */
/******/    (() => {
/******/        // define __esModule on exports
/******/        __webpack_require__.r = (exports) => {
/******/            if (typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/                Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
                /******/
            }
/******/            Object.defineProperty(exports, '__esModule', { value: true });
            /******/
        };
        /******/
    })();
    /******/
    /************************************************************************/
    var __webpack_exports__ = {};
    // This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
    (() => {
        var exports = __webpack_exports__;
        /*!**********************!*\
          !*** ./src/index.ts ***!
          \**********************/

        Object.defineProperty(exports, "__esModule", ({ value: true }));
        var message_1 = __webpack_require__(/*! ./message/message */ "./src/message/message.ts");
        __webpack_require__(/*! ./index.scss */ "./src/index.scss");
        window.renderMessage = message_1.renderMessage;
        window.showMessageInput = message_1.showMessageInput;
        window.handleInputKeyDown = message_1.handleInputKeyDown;

    })();

    /******/
})()
    ;
//# sourceMappingURL=index.js.map