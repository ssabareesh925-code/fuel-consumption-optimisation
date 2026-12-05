
/* =========================================
   FUELOPT — MATHEMATICAL CALCULATION ENGINE
   Mathematics Project 2026
========================================= */

"use strict";

// DOM ELEMENTS
const distanceInput = document.getElementById("distance");
const mileageInput = document.getElementById("mileage");
const priceInput = document.getElementById("fuelPrice");
const reductionInput = document.getElementById("improvement");

const calculateButton = document.getElementById("calculateBtn");
const errorMessage = document.getElementById("errorMessage");

// RESULT ELEMENTS
const fuelResult = document.getElementById("fuelResult");
const costResult = document.getElementById("costResult");
const newFuelResult = document.getElementById("newFuelResult");
const newCostResult = document.getElementById("newCostResult");
const savingResult = document.getElementById("savingResult");
const percentageResult = document.getElementById("percentageResult");

// CURRENCY FORMATTER
const currency = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
});

// NUMBER FORMATTER
const number = new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
});

// MATHEMATICAL CALCULATION
function calculateFuel() {

    const distance = Number(distanceInput.value);
    const mileage = Number(mileageInput.value);
    const fuelPrice = Number(priceInput.value);
    const reduction = Number(reductionInput.value);

    // INPUT VALIDATION
    if (
        distanceInput.value.trim() === "" ||
        mileageInput.value.trim() === "" ||
        priceInput.value.trim() === "" ||
        reductionInput.value.trim() === ""
    ) {
        showError("Please fill in all the fields.");
        return;
    }

    if (
        !Number.isFinite(distance) ||
        !Number.isFinite(mileage) ||
        !Number.isFinite(fuelPrice) ||
        !Number.isFinite(reduction) ||
        distance <= 0 ||
        mileage <= 0 ||
        fuelPrice <= 0
    ) {
        showError("Enter valid positive values for distance, mileage and fuel price.");
        return;
    }

    if (reduction < 0 || reduction >= 100) {
        showError("Fuel reduction must be between 0% and less than 100%.");
        return;
    }

    // STEP 1: ORIGINAL FUEL CONSUMPTION
    const originalFuel = distance / mileage;

    // STEP 2: ORIGINAL JOURNEY COST
    const originalCost = originalFuel * fuelPrice;

    // STEP 3: REDUCED FUEL CONSUMPTION
    const reducedFuel = originalFuel * (1 - reduction / 100);

    // STEP 4: NEW JOURNEY COST
    const reducedCost = reducedFuel * fuelPrice;

    // STEP 5: FINANCIAL SAVINGS
    const savings = originalCost - reducedCost;

    // STEP 6: ACTUAL COST REDUCTION
    const percentageSaved =
        originalCost > 0
            ? (savings / originalCost) * 100
            : 0;

    // DISPLAY RESULTS
    fuelResult.textContent = number.format(originalFuel) + " L";
    costResult.textContent = currency.format(originalCost);

    newFuelResult.textContent = number.format(reducedFuel) + " L";
    newCostResult.textContent = currency.format(reducedCost);

    savingResult.textContent = currency.format(savings);

    percentageResult.textContent =
        number.format(percentageSaved) + "% cost reduction";

    // CLEAR ERRORS
    errorMessage.textContent = "";
}

// ERROR HANDLING
function showError(message) {
    errorMessage.textContent = message;
}

// CALCULATE BUTTON
calculateButton.addEventListener("click", calculateFuel);

// AUTOMATIC CALCULATION WHEN INPUTS CHANGE
[
    distanceInput,
    mileageInput,
    priceInput,
    reductionInput
].forEach(input => {
    input.addEventListener("input", calculateFuel);
});

// INITIAL CALCULATION
calculateFuel();

console.log("FUELOPT mathematical calculation engine initialized.");
