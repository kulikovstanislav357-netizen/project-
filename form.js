const defaultUnitValue = 500;
const defaultExtraValue = 150;

function getResult(quantityText, unitValue, extraValue, currency = "руб.") {
  const cleaned = String(quantityText).trim();

  if (cleaned === "") {
    return "Укажите количество";
  }

  const quantity = Number(cleaned);

  if (Number.isNaN(quantity)) {
    return "Введите число";
  }

  if (!Number.isInteger(quantity) || quantity < 1) {
    return "Количество должно быть целым числом от 1";
  }

  const total = quantity * unitValue + extraValue;
  return "Итого: " + total + " " + currency;
}

const form = document.querySelector("form");
const result = document.querySelector("#result");

form.addEventListener("input", function () {
  result.textContent = "";
});

form.addEventListener("submit", function (event) {
  event.preventDefault();
  result.textContent = "";

  const quantityText = document.querySelector("#quantity").value;
  const select = document.querySelector("#item");

  if (!select.value) {
    result.textContent = "Выберите товар из списка";
    return;
  }

  const itemName = select.options[select.selectedIndex].text;

  let currentUnit = defaultUnitValue;
  let currentExtra = defaultExtraValue;
  let currency = "руб.";

  if (select.value === "item1") {
    currentUnit = 1200;
    currentExtra = 0;
    currency = "₽";
  }

  const message = getResult(quantityText, currentUnit, currentExtra, currency);

  if (message.startsWith("Итого:")) {
    result.textContent = itemName + ". " + message;
  } else {
    result.textContent = message;
  }
});
