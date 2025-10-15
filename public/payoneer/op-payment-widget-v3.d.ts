export default checkoutList;
export type abortFunctionCB = (opgResponse?: any) => any;
export type proceedFunctionCB = (opgResponse?: any) => any;
export type doOperationCB = (data: {
    method: string;
    url: string;
}, callback: () => void) => any;
export type onResultCB = (opgResponse?: any) => any;
export type onBeforeCharge = Function;
export type onBeforeServerError = Function;
export type InputConfigProperties = {
    /**
     * - The ID of the HTML element of the submit button defined by merchant.
     */
    payButton: string;
    /**
     * - The URL of the OPG service that will handle all the AJAX calls. It depends on the OPG version and environment you are using.
     */
    baseUrl?: string;
    /**
     * - The ID of the LIST object as returned by the LIST Response. If not provided in the JavaScript call, the library will look for a GET query parameter called `listId` and use its value if found.
     */
    listId?: string;
    /**
     * - The URL to the generated LIST object as returned by the LIST response. If not provided in the JavaScript call, the library will look for a GET query parameter calles listUrl and use its value if found.
     */
    listUrl?: string;
    /**
     * - If your application stores CSS files in a different directory level than your checkout page, use this parameter to reference the location of `widget*.css` or `widget-card-view*.css`. payButton - The ID of the HTML element of the submit button defined by merchant.
     */
    widgetCssUrl?: string;
    /**
     * - The ID of the HTML element that contains the submit button. Used with methods that require proprietary provider buttons, which will then replace the standard payment button dynamically.
     */
    payButtonContainer?: string;
    /**
     * - pp3 is the default template
     */
    templateName?: string;
    /**
     * - Default: `false`. When set to `true` puts each payment method inside cards. In practice this means that the payment page will render as if in mobile mode, even on desktop clients.
     */
    cardView?: boolean;
    /**
     * - Default: `true`. When set to `true`, the loading spinner rendered by the widget covers the entire containing page, typically the page where the widget is loading. This means the entire contents are dimmed and inactive. When set to false, the widget renders a spinner only in the container assigned to it. This mode can be used to avoid conflicts with a loading spinner rendered by the shop itself.
     */
    fullPageLoading?: boolean;
    /**
     * - Default: `true`. Enables the "Smart Network Switch" feature for cards. "Smart Network Switch" automatically detects the credit card scheme by its card number while typing. It is meaningless for payment methods other than cards.
     */
    smartSwitch?: boolean;
    /**
     * - Default: `false`. Used to load alternative payment methods in the summary page. Some methods such as PayPal Smart Buttons or Apple Pay will trigger a payment once their submit button is pressed, so if you want to use a summary page they must be initialized only there.
     */
    summaryPage?: boolean;
    /**
     * - Enable or disable live validation
     */
    liveValidation?: boolean;
    /**
     * - Enable or disable
     */
    suppressIFrameDefault?: boolean;
    /**
     * - Enable animations
     */
    useAnimations?: boolean;
    /**
     * - Combine registration options. Default `false`
     */
    combineRegistrationOptions?: boolean;
    /**
     * - Number of milliseconds to delay validation
     */
    validationDelay?: number;
    /**
     * - Speed of animations
     */
    animationSpeed?: number;
    /**
     * - If the AJAX library is initialized in Summary Page mode (see `summaryPage` attribute) this object will contain `doOperation` and/or `onResult` callbacks implemented by you.
     */
    summaryPageHandler?: any;
    /**
     * - Pass the response of List request.
     */
    listDetails?: any;
    /**
     * - Custom function to deal with `ABORT` interaction code of
     * the response object. If set, it will replace the redirect defined in `callback.cancelUrl`.
     * - `abortFunction` has single parameter which contains `opgResponse`
     */
    abortFunction?: abortFunctionCB;
    /**
     * - Custom function to deal with `PROCEED` interaction code of the response
     * object. If set, it will replace the redirect defined in `callback.returnUrl` and `callback.summaryUrl`.
     * Note that this function replaces two possible redirection (return on success and summary page), so you have to act on
     * the OPG response object to construct a proper replacement for a success or summary.
     * - `proceedFunction` has single parameter which contains `opgResponse`
     * - More info about `opgResponse` https://developer.payoneer.com/orchestration/index.html
     */
    proceedFunction?: proceedFunctionCB;
    /**
     * - For selective native integrations using custom styling via external
     * CSS file, it might be needed to also adapt the container iFrames height to properly fit customized input fields forpayment
     * methods, saved accounts or preset accounts.
     * - `iFrameScaleFunction` has no parameter and it must return a `number`
     */
    iFrameScaleFunction?: () => number;
    /**
     * - If the AJAX library is initialized in Summary Page mode (see `summaryPage`
     * attribute) this callback function can be implemented to execute any operation once the user press the submit button.
     * This function must be declared within a `summaryPageHandler` container object.
     * - `doOperation` has single parameter which contains `opgResponse`
     */
    doOperation?: doOperationCB;
    /**
     * - If the AJAX library is initialized in Summary Page mode (see `summaryPage` attribute)
     * this callback function can be implemented to handle responses This function must be declared within a `summaryPageHandler`
     * container object. from operations executed after the user presses the submit button
     * - `onResult` has single parameter which contains `opgResponse`
     */
    onResult?: onResultCB;
    /**
     * - Redirect third party PSP in new tab.
     */
    providerRedirectInNewWindow?: boolean;
    /**
     * - `Window.open` specs/features params
     */
    providerRedirectWindowSpecs?: string;
    /**
     * - {@link onBeforeCharge}
     */
    onBeforeCharge: Function;
    /**
     * - {@link onBeforeServerError}
     */
    onBeforeServerError: Function;
};
/**
 * @callback abortFunctionCB
 * @param {Object} [opgResponse] More info about OPG responses https://developer.payoneer.com/orchestration/index.html
 */
/**
 * @callback proceedFunctionCB
 * @param {Object} [opgResponse] More info about OPG responses https://developer.payoneer.com/orchestration/index.html
 */
/**
 * @callback doOperationCB
 * @param {{ method: string, url: string }} data contains operation info. for instance method (POST, GET etc) and url
 * @param {function(): void} callback - Callback function after operation
 */
/**
 * @callback onResultCB
 * @param {Object} [opgResponse] More info about OPG responses https://developer.payoneer.com/orchestration/index.html
 */
/**
 * @typedef {function} onBeforeCharge
 * @async
 * @callback onBeforeCharge
 * @return {Promise<boolean>} Proceed with charge or not
 */
/**
 *
 * @typedef {function} onBeforeServerError
 * @async
 * @callback onBeforeServerError
 * @return {Promise<boolean>} Proceed with default error handling logic or allow custom handling
 */
/**
 * @typedef {Object} InputConfigProperties
 * @property {string} payButton - The ID of the HTML element of the submit button defined by merchant.
 * @property {string} [baseUrl] - The URL of the OPG service that will handle all the AJAX calls. It depends on the OPG version and environment you are using.
 * @property {string} [listId] - The ID of the LIST object as returned by the LIST Response. If not provided in the JavaScript call, the library will look for a GET query parameter called `listId` and use its value if found.
 * @property {string} [listUrl] - The URL to the generated LIST object as returned by the LIST response. If not provided in the JavaScript call, the library will look for a GET query parameter calles listUrl and use its value if found.
 * @property {string} [widgetCssUrl] - If your application stores CSS files in a different directory level than your checkout page, use this parameter to reference the location of `widget*.css` or `widget-card-view*.css`. payButton - The ID of the HTML element of the submit button defined by merchant.
 * @property {string} [payButtonContainer] - The ID of the HTML element that contains the submit button. Used with methods that require proprietary provider buttons, which will then replace the standard payment button dynamically.
 * @property {string} [templateName="pp3"] - pp3 is the default template
 * @property {boolean} [cardView] - Default: `false`. When set to `true` puts each payment method inside cards. In practice this means that the payment page will render as if in mobile mode, even on desktop clients.
 * @property {boolean} [fullPageLoading] - Default: `true`. When set to `true`, the loading spinner rendered by the widget covers the entire containing page, typically the page where the widget is loading. This means the entire contents are dimmed and inactive. When set to false, the widget renders a spinner only in the container assigned to it. This mode can be used to avoid conflicts with a loading spinner rendered by the shop itself.
 * @property {boolean} [smartSwitch] - Default: `true`. Enables the "Smart Network Switch" feature for cards. "Smart Network Switch" automatically detects the credit card scheme by its card number while typing. It is meaningless for payment methods other than cards.
 * @property {boolean} [summaryPage] - Default: `false`. Used to load alternative payment methods in the summary page. Some methods such as PayPal Smart Buttons or Apple Pay will trigger a payment once their submit button is pressed, so if you want to use a summary page they must be initialized only there.
 * @property {boolean} [liveValidation] - Enable or disable live validation
 * @property {boolean} [suppressIFrameDefault] - Enable or disable
 * @property {boolean} [useAnimations] - Enable animations
 * @property {boolean} [combineRegistrationOptions] - Combine registration options. Default `false`
 * @property {number} [validationDelay]- Number of milliseconds to delay validation
 * @property {number} [animationSpeed] - Speed of animations
 * @property {Object} [summaryPageHandler] - If the AJAX library is initialized in Summary Page mode (see `summaryPage` attribute) this object will contain `doOperation` and/or `onResult` callbacks implemented by you.
 * @property {Object} [listDetails] - Pass the response of List request.
 * @property {abortFunctionCB} [abortFunction] - Custom function to deal with `ABORT` interaction code of
 *  the response object. If set, it will replace the redirect defined in `callback.cancelUrl`.
 * - `abortFunction` has single parameter which contains `opgResponse`
 * @property {proceedFunctionCB} [proceedFunction] - Custom function to deal with `PROCEED` interaction code of the response
 * object. If set, it will replace the redirect defined in `callback.returnUrl` and `callback.summaryUrl`.
 * Note that this function replaces two possible redirection (return on success and summary page), so you have to act on
 * the OPG response object to construct a proper replacement for a success or summary.
 * - `proceedFunction` has single parameter which contains `opgResponse`
 * - More info about `opgResponse` https://developer.payoneer.com/orchestration/index.html
 * @property {function(): number} [iFrameScaleFunction] - For selective native integrations using custom styling via external
 * CSS file, it might be needed to also adapt the container iFrames height to properly fit customized input fields forpayment
 * methods, saved accounts or preset accounts.
 * - `iFrameScaleFunction` has no parameter and it must return a `number`
 * @property {doOperationCB} [doOperation] - If the AJAX library is initialized in Summary Page mode (see `summaryPage`
 * attribute) this callback function can be implemented to execute any operation once the user press the submit button.
 * This function must be declared within a `summaryPageHandler` container object.
 * - `doOperation` has single parameter which contains `opgResponse`
 * @property {onResultCB} [onResult] - If the AJAX library is initialized in Summary Page mode (see `summaryPage` attribute)
 * this callback function can be implemented to handle responses This function must be declared within a `summaryPageHandler`
 * container object. from operations executed after the user presses the submit button
 * - `onResult` has single parameter which contains `opgResponse`
 * @property {boolean} [providerRedirectInNewWindow] - Redirect third party PSP in new tab.
 * @property {string} [providerRedirectWindowSpecs] - `Window.open` specs/features params
 * @property {function} onBeforeCharge - {@link onBeforeCharge}
 * @property {function} onBeforeServerError - {@link onBeforeServerError}
 */
/**
 * Initializes the plugin.
 *
 * @param {string} elementId - Element ID
 * @param {InputConfigProperties} inputConfig - {@link InputConfigProperties}
 *
 * @see https://orchestrationdocs.payoneer.com/docs/web-sdk
 */
export function checkoutList(elementId: string, inputConfig: InputConfigProperties): void;
/**
 * Third party redirect handler which should be available in the
 * return and cancel pages mentioned in list request.
 *
 * @param {function(params?: Object): void} noParentTabCallback - Callback function to execute if the parent tab/window is closed
 *
 * @see https://orchestrationdocs.payoneer.com/docs/integrate-redirect-networks
 * @see https://orchestrationdocs.payoneer.com/docs/create-a-summary-page#code-samples
 */
export function providerRedirectHandler(noParentTabCallback: any): void;
import { destroyWidget } from "./services/destroy.service";
export function rerenderWidget(inputConfig?: {}): void;
export const OP_PAYMENT_WIDGET_V3_VERSION: any;
export { destroyWidget };
//# sourceMappingURL=op-payment-widget-v3.d.ts.map