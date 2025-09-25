const convertButton = document.querySelector(".convert-button");
const currencySelectC = document.querySelector(".currency-selectedC");
const currencySelectT = document.querySelector(".currency-selectedT");

function convertValues() {
  const inputCurrencyValue = document.querySelector(".input-currency").value;
  const currencyValueToConvert = document.querySelector(
    ".currency-value-to-convert"
  );
  const currencyValueConverted = document.querySelector(".currency-value");

  if (currencySelectT.value == currencySelectC.value) {
    alert("Não é possivel converter a mesma moeda!!!");
  }
  else {
    if (currencySelectT.value == "real") {
    currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(inputCurrencyValue);
    const dolarToday = 5.28;
    const euroToday = 6.21;
    const libraToday = 7.16;
    if (currencySelectC.value == "dolar") {
      currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(inputCurrencyValue / dolarToday);
    }
    if (currencySelectC.value == "euro") {
      currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
        style: "currency",
        currency: "EUR",
      }).format(inputCurrencyValue / euroToday);
    }
    if (currencySelectC.value == "libra") {
      currencyValueConverted.innerHTML = new Intl.NumberFormat("en-GB", {
        style: "currency",
        currency: "GBP",
      }).format(inputCurrencyValue / libraToday);
    }
  }

  if (currencySelectT.value == "dolar") {
    currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(inputCurrencyValue);
    const euroToday = 1.18;
    const realToday = 0.19;
    const libraToday = 1.34;
    if (currencySelectC.value == "euro") {
      currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
        style: "currency",
        currency: "EUR",
      }).format(inputCurrencyValue / euroToday);
    }
    if (currencySelectC.value == "real") {
      currencyValueConverted.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
      }).format(inputCurrencyValue / realToday);
    }
    if (currencySelectC.value == "libra") {
      currencyValueConverted.innerHTML = new Intl.NumberFormat("en-GB", {
        style: "currency",
        currency: "GBP",
      }).format(inputCurrencyValue / libraToday);
    }
  }

  if (currencySelectT.value == "euro") {
    currencyValueToConvert.innerHTML = new Intl.NumberFormat("de-DE", {
      style: "currency",
      currency: "EUR",
    }).format(inputCurrencyValue);
    const dolarToday = 0.86;
    const realToday = 0.16;
    const libraToday = 1.14;
    if (currencySelectC.value == "real") {
      currencyValueConverted.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
      }).format(inputCurrencyValue / realToday);
    }
    if (currencySelectC.value == "dolar") {
      currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(inputCurrencyValue / dolarToday);
    }
    if (currencySelectC.value == "libra") {
      currencyValueConverted.innerHTML = new Intl.NumberFormat("en-GB", {
        style: "currency",
        currency: "GBP",
      }).format(inputCurrencyValue / libraToday);
    }
  }

  if (currencySelectT.value == "libra") {
    currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-GB", {
      style: "currency",
      currency: "GBP",
    }).format(inputCurrencyValue);
    const dolarToday = 0.75;
    const realToday = 0.14;
    const euroToday = 0.87;
    if (currencySelectC.value == "real") {
      currencyValueConverted.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
      }).format(inputCurrencyValue / realToday);
    }
    if (currencySelectC.value == "dolar") {
      currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(inputCurrencyValue / dolarToday);
    }
    if (currencySelectC.value == "euro") {
      currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
        style: "currency",
        currency: "EUR",
      }).format(inputCurrencyValue / euroToday);
    }
  }
  }
  
}

function changeCurrencyT() {
  const currencyName = document.getElementById("currency-nameT");
  const imagemTrocada = document.querySelector(".imagem-trocadaT");

  if (currencySelectT.value == "dolar") {
    currencyName.innerHTML = "Dólar Americano";
    imagemTrocada.src = "./assets/dolar.png";
  }
  if (currencySelectT.value == "euro") {
    currencyName.innerHTML = "Euro";
    imagemTrocada.src = "./assets/euro.png";
  }
  if (currencySelectT.value == "real") {
    currencyName.innerHTML = "Real";
    imagemTrocada.src = "./assets/real.png";
  }
  if (currencySelectT.value == "libra") {
    currencyName.innerHTML = "Libra";
    imagemTrocada.src = "./assets/Libra.png";
  }
  convertValues();
}

function changeCurrencyC() {
  const currencyName = document.getElementById("currency-name");
  const imagemTrocada = document.querySelector(".imagem-trocada");

  if (currencySelectC.value == "dolar") {
    currencyName.innerHTML = "Dólar Americano";
    imagemTrocada.src = "./assets/dolar.png";
  }
  if (currencySelectC.value == "euro") {
    currencyName.innerHTML = "Euro";
    imagemTrocada.src = "./assets/euro.png";
  }
  if (currencySelectC.value == "real") {
    currencyName.innerHTML = "Real";
    imagemTrocada.src = "./assets/real.png";
  }
  if (currencySelectC.value == "libra") {
    currencyName.innerHTML = "Libra";
    imagemTrocada.src = "./assets/Libra.png";
  }
  convertValues();
}

currencySelectT.addEventListener("change", changeCurrencyT);
currencySelectC.addEventListener("change", changeCurrencyC);
convertButton.addEventListener("click", convertValues);
