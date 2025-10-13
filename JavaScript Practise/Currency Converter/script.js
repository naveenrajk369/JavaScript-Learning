const from = document.getElementById("from");
const to = document.getElementById("to");
const amount = document.getElementById("amount");
const result = document.getElementById("result");
const form = document.getElementById("currency-form");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const fromCurrency = from.value.toUpperCase().trim();
  const toCurrency = to.value.toUpperCase().trim();
  const amt = parseFloat(amount.value);

  if (!amt || amt <= 0) {
    result.textContent = "Please Enter Valid Amount!";
    return;
  }
  result.textContent = "Converting...";
  try {
    const response = await fetch(
      `https://api.frankfurter.app/latest?amount=${amt}&from=${fromCurrency}&to=${toCurrency}`
    );
    if (!response.ok) {
      throw new Error("Invalid Currency code");
    }
    const data = await response.json();
    const converted = data.rates[toCurrency];

    if (!converted) {
      result.textContent = `Currency ${toCurrency} not found. Use Valid 3-letter Code! eg: USD, INR . `;
      return;
    }

    // const converted = (amt * rate).toFixed(2);
    result.textContent = `${amt} ${fromCurrency} = ${converted.toFixed(
      2
    )} ${toCurrency}`;
  } catch (error) {
    result.textContent = "Error fetching data. Check currency codes.";
  }
});
