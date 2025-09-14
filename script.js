const apiUrl = "https://api.exchangerate-api.com/v4/latest/USD";

const fromCurrency = document.getElementById("from-currency");
const toCurrency = document.getElementById("to-currency");
const amount = document.getElementById("amount");
const result = document.getElementById("result");
const convertBtn = document.getElementById("convert-btn");

// Fetch currency data and populate dropdowns
fetch(apiUrl)
  .then(response => response.json())
  .then(data => {
    const currencies = Object.keys(data.rates);
    currencies.forEach(currency => {
      const option1 = document.createElement("option");
      const option2 = document.createElement("option");
      option1.value = option2.value = currency;
      option1.textContent = option2.textContent = currency;
      fromCurrency.appendChild(option1);
      toCurrency.appendChild(option2);
    });
  })
  .catch(error => console.error("Error fetching exchange rates:", error));

// Convert currency
convertBtn.addEventListener("click", () => {
  const from = fromCurrency.value;
  const to = toCurrency.value;
  const amountValue = parseFloat(amount.value);

  if (!from || !to || isNaN(amountValue)) {
    result.textContent = "Please fill in all fields.";
    return;
  }

  fetch(`${apiUrl}`)
    .then(response => response.json())
    .then(data => {
      const rate = data.rates[to] / data.rates[from];
      const convertedAmount = (amountValue * rate).toFixed(2);
      result.textContent = `${amountValue} ${from} = ${convertedAmount} ${to}`;
    })
    .catch(error => console.error("Error converting currency:", error));
});
