const billInput = document.getElementById('billAmount');
const tipPercentageInput = document.getElementById('tipPercentage');
const numPeopleInput = document.getElementById('numPeople');

const calculateBtn = document.getElementById('calculateBtn');

const tipAmountDisplay = document.getElementById('tipAmountDisplay');
const totalBillDisplay = document.getElementById('totalBillDisplay');
const perPersonDisplay = document.getElementById('perPersonDisplay');

function calculateSplit() {
    const billValue = parseFloat(billInput.value);
    const tipValue = parseFloat(tipPercentageInput.value);
    const peopleValue = parseInt(numPeopleInput.value);

    const totalTip = billValue * (tipValue / 100);
    const totalBill = billValue + totalTip;
    const perPerson = totalBill / peopleValue;

    tipAmountDisplay.textContent = totalTip.toFixed(2);
    totalBillDisplay.textContent = totalBill.toFixed(2);
    perPersonDisplay.textContent = perPerson.toFixed(2);
}

calculateBtn.addEventListener('click', calculateSplit);