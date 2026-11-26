// 1. Create index.html and app.js. Convert five functions of your Day 8 invoice project into arrow functions and explain the three syntax shortcuts you used.

// Smart billing  interactive lab

/*const quantityInput = document.getElementById("quantity");
const calculateBtn = document.getElementById("calculateBtn");
const output = document.getElementById("output");
const price = 250;
calculateBtn.addEventListener("click", function () {
  const quantity = Number(quantityInput.value);
  if (isNaN(quantity) || quantity <= 0) {
    output.textContent = "Please enter a valid positive quantity.";
    return;
  }*/

// invoice functions
/* const amount = price * quantity;
  const discount = amount * (amount > 1000 ? 0.1 : 0.05);
  const gst = (amount - discount) * 0.18;
  const finalAmount = amount - discount + gst;
  output.textContent = `Amount: Rs.${amount.toFixed(2)} | Discount: Rs.${discount.toFixed(2)} | GST: Rs.${gst.toFixed(2)} | Final Amount: Rs.${finalAmount.toFixed(2)}`;
});
*/

// Arrow functions:

const quantityInput = document.getElementById("quantity");
const calculateBtn = document.getElementById("calculateBtn");
const output = document.getElementById("output");
const price = 250;

const calculateAmount = (price, quantity) => price * quantity;

const calculateDiscount = (amount) => amount * (amount > 1000 ? 0.1 : 0.05);

const calculateGST = (amount, discount) => (amount - discount) * 0.18;

const calculateFinalAmount = (amount, discount, gst) => amount - discount + gst;
calculateBtn.addEventListener("click", () => {
  const quantity = Number(quantityInput.value);
  if (isNaN(quantity) || quantity <= 0) {
    output.textContent = "Please enter a valid positive quantity.";
    return;
  }
  const amount = calculateAmount(price, quantity);
  const discount = calculateDiscount(amount);
  const gst = calculateGST(amount, discount);
  const finalAmount = calculateFinalAmount(amount, discount, gst);

  output.textContent = `Amount: Rs.${amount.toFixed(2)} | Discount: Rs.${discount.toFixed(2)} | GST: Rs.${gst.toFixed(2)} | Final Amount: Rs.${finalAmount.toFixed(2)}`;
});
