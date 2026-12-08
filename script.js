const API_URL = "http://localhost:7071/api/monitorarMoedas";

const convertButton = document.querySelector("#button-container");
const valor = document.querySelector("#input-container");

const valueToConvert = document.querySelector("#p6");
const convertedValue = document.querySelector("#p8");

const convertSelect = document.querySelector("#convert-select");
const currencySelect = document.querySelector("#curency-select");

const imgToConvertCurrency = document.querySelector("#img-to-convert-currency");
const imgConvertedCurrency = document.querySelector("#img-converted-currency");

const convertCurrencyName = document.querySelector("#convert-currency-name");
const convertedCurrencyName = document.querySelector(
  "#converted-currency-name",
);

const CURRENCY_CONFIG = {
  real: {
    name: "Real",
    img: "./assets/real.png",
    alt: "currency-real",
    placeholder: "R$ 0,00",
    locale: "pt-BR",
    currency: "BRL",
  },
  dolar: {
    name: "Dólar",
    img: "./assets/estados-unidos-1.png",
    alt: "currency-dolar",
    placeholder: "US$ 0.00",
    locale: "en-US",
    currency: "USD",
  },
  euro: {
    name: "Euro",
    img: "./assets/euro.png",
    alt: "currency-euro",
    placeholder: "0,00 €",
    locale: "de-DE",
    currency: "EUR",
  },
  libra: {
    name: "Libra",
    img: "./assets/libra-1.png",
    alt: "currency-libra",
    placeholder: "£0.00",
    locale: "en-GB",
    currency: "GBP",
  },
  bitcoin: {
    name: "Bitcoin",
    img: "./assets/bitcoin-1.png",
    alt: "currency-bitcoin",
    placeholder: "0.000000",
    locale: "en-US",
    currency: "BTC",
  },
};

function formatCurrency(amount, currencyKey) {
  const config = CURRENCY_CONFIG[currencyKey];

  if (currencyKey === "bitcoin") {
    return new Intl.NumberFormat(config.locale, {
      style: "decimal",
      minimumFractionDigits: 6,
      maximumFractionDigits: 6,
    }).format(amount);
  }

  return new Intl.NumberFormat(config.locale, {
    style: "currency",
    currency: config.currency,
  }).format(amount);
}

async function convertValues() {
  const amount = Number(valor.value) || 0;
  const fromCurrency = convertSelect.value;
  const toCurrency = currencySelect.value;

  valueToConvert.innerHTML = formatCurrency(amount, fromCurrency);

  try {
    const response = await fetch(API_URL, {
      method: "POST",
    });

    if (!response.ok) {
      throw new Error(`Erro HTTP: ${response.status}`);
    }

    const resJson = await response.json();
    const dadosMoedas = resJson.dados.dados;

    const ratesInBrl = {
      real: 1,
      dolar: Number(dadosMoedas.USD),
      euro: Number(dadosMoedas.EUR),
      libra: Number(dadosMoedas.GBP),
      bitcoin: Number(dadosMoedas.BTC),
    };

    const amountInBrl = amount * ratesInBrl[fromCurrency];
    const result = amountInBrl / ratesInBrl[toCurrency];

    convertedValue.innerHTML = formatCurrency(result, toCurrency);
  } catch (error) {
    console.error("Erro ao buscar cotações na API da Azure:", error);
    convertedValue.innerHTML = "API indisponível";
  }
}

function upCurrencyChange() {
  const config = CURRENCY_CONFIG[convertSelect.value];

  imgToConvertCurrency.src = config.img;
  imgToConvertCurrency.alt = config.alt;
  convertCurrencyName.innerText = config.name;
  valueToConvert.innerHTML = config.placeholder;
  valor.placeholder = config.placeholder;
}

function downCurrencyChange() {
  const config = CURRENCY_CONFIG[currencySelect.value];

  imgConvertedCurrency.src = config.img;
  imgConvertedCurrency.alt = config.alt;
  convertedCurrencyName.innerText = config.name;
  convertedValue.innerHTML = config.placeholder;
}

convertButton.addEventListener("click", convertValues);
convertSelect.addEventListener("change", upCurrencyChange);
currencySelect.addEventListener("change", downCurrencyChange);
