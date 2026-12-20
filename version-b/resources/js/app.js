/**
 * Entry point jQuery della landing. Ogni modulo gestisce un blocco BEM.
 */
import $ from "jquery";
import { initHeader } from "./modules/header";
import { initDialogs } from "./modules/dialog";
import { initCatalog } from "./modules/catalog";
import { initQuickView } from "./modules/quickview";
import { initCart } from "./modules/cart";
import { initContact } from "./modules/contact";

window.$ = window.jQuery = $;

$(() => {
    initHeader();
    initDialogs();
    initCatalog();
    initQuickView();
    initCart();
    initContact();
});
