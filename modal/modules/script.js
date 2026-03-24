import Modal from "./modal.js";
import initTooltip from "./tooltip.js";
import initDropdownMenu from "./dropdown-menu.js";
import initAnimaNumeros from "./anima-numeros.js";
import initFetchAnimais from "./fetch-animais.js";
import initFetchBitcoin from "./fetch-bitcoin.js";

const modal = new Modal('[data-modal="abrir"]'
modal.init();

initTooltip();
initDropdownMenu();
initAnimaNumeros();
initFetchAnimais();
initFetchBitcoin();
