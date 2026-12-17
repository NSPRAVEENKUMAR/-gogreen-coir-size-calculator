(function () {
  "use strict";

  const INCH_TO_SQM = 0.00064516;
  const SQFT_TO_SQM = 0.09290304;
  const SQM_TO_SQFT = 10.7639104167;

  // Inputs
  const unitSelect = document.getElementById("unit");
  const lengthInput = document.getElementById("length");
  const widthInput = document.getElementById("width");
  const ratePerSqmInput = document.getElementById("rate-per-sqm");
  const numMatsInput = document.getElementById("num-mats");
  const sqftInput = document.getElementById("sqft-input");
  const sqmInput = document.getElementById("sqm-input");

  // Unit labels
  const lengthUnitLabel = document.getElementById("length-unit-label");
  const widthUnitLabel = document.getElementById("width-unit-label");

  // Error elements
  const lengthError = document.getElementById("length-error");
  const widthError = document.getElementById("width-error");
  const rateError = document.getElementById("rate-error");
  const matsError = document.getElementById("mats-error");
  const sqftError = document.getElementById("sqft-error");
  const sqmError = document.getElementById("sqm-error");

  // Result elements - Section 1
  const resUnit = document.getElementById("res-unit");
  const resLength = document.getElementById("res-length");
  const resWidth = document.getElementById("res-width");
  const resSqmPerMat = document.getElementById("res-sqm-per-mat");

  // Result elements - Section 2
  const resRateSqmPerMat = document.getElementById("res-rate-sqm-per-mat");
  const resRatePerSqm = document.getElementById("res-rate-per-sqm");
  const resPricePerPiece = document.getElementById("res-price-per-piece");

  // Result elements - Section 3
  const resTotalSqmPerMat = document.getElementById("res-total-sqm-per-mat");
  const resNumMats = document.getElementById("res-num-mats");
  const resTotalSqm = document.getElementById("res-total-sqm");

  // Result elements - Section 4
  const resSqftToSqm = document.getElementById("res-sqft-to-sqm");
  const resSqmToSqft = document.getElementById("res-sqm-to-sqft");

  // Action buttons
  const copyBtn = document.getElementById("copy-btn");
  const clearBtn = document.getElementById("clear-btn");
  const clearConversionBtn = document.getElementById("clear-conversion-btn");
  const copyStatus = document.getElementById("copy-status");

  /**
   * Formats a number up to `maxDecimals` without trailing zeros.
   */
  function formatNumber(value, maxDecimals = 4) {
    if (!Number.isFinite(value)) return "—";
    return Number(value.toFixed(maxDecimals)).toString();
  }

  /**
   * Formats SQM values to exactly 4 decimal places.
   */
  function formatSqm(value) {
    if (!Number.isFinite(value)) return "—";
    return value.toFixed(4);
  }

  /**
   * Formats currency in INR (₹) with 2 decimal places.
   */
  function formatCurrency(value) {
    if (!Number.isFinite(value)) return "—";
    return (
      "₹" +
      value.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })
    );
  }

  /**
   * Validates a positive numeric input element.
   */
  function validatePositiveInput(inputEl, errorEl, fieldLabel) {
    const raw = inputEl.value.trim();
    if (raw === "") {
      inputEl.classList.remove("invalid");
      errorEl.textContent = "";
      return { valid: false, empty: true, value: null };
    }

    const num = Number(raw);
    if (!Number.isFinite(num) || num <= 0) {
      inputEl.classList.add("invalid");
      errorEl.textContent = `${fieldLabel} must be a positive number.`;
      return { valid: false, empty: false, value: null };
    }

    inputEl.classList.remove("invalid");
    errorEl.textContent = "";
    return { valid: true, empty: false, value: num };
  }

  function calculateAndRender() {
    const unit = unitSelect.value;
    lengthUnitLabel.textContent = unit;
    widthUnitLabel.textContent = unit;
    resUnit.textContent = unit;

    const lengthState = validatePositiveInput(lengthInput, lengthError, "Length");
    const widthState = validatePositiveInput(widthInput, widthError, "Width");
    const rateState = validatePositiveInput(ratePerSqmInput, rateError, "Rate per SQM");
    const matsState = validatePositiveInput(numMatsInput, matsError, "Number of Mats");

    resLength.textContent = lengthState.valid
      ? `${formatNumber(lengthState.value)} ${unit}`
      : "—";
    resWidth.textContent = widthState.valid
      ? `${formatNumber(widthState.value)} ${unit}`
      : "—";

    // Section 1: SQM per Mat (full precision for downstream calculations)
    let sqmPerMat = null;
    if (lengthState.valid && widthState.valid) {
      if (unit === "CM") {
        sqmPerMat = (lengthState.value * widthState.value) / 10000;
      } else {
        sqmPerMat = lengthState.value * widthState.value * INCH_TO_SQM;
      }
    }

    if (sqmPerMat !== null) {
      const formattedSqm = formatSqm(sqmPerMat);
      resSqmPerMat.textContent = formattedSqm;
      resRateSqmPerMat.textContent = formattedSqm;
      resTotalSqmPerMat.textContent = formattedSqm;
    } else {
      resSqmPerMat.textContent = "—";
      resRateSqmPerMat.textContent = "—";
      resTotalSqmPerMat.textContent = "—";
    }

    // Section 2: Rate Calculation
    resRatePerSqm.textContent = rateState.valid
      ? formatCurrency(rateState.value)
      : "—";

    if (sqmPerMat !== null && rateState.valid) {
      const pricePerPiece = sqmPerMat * rateState.value;
      resPricePerPiece.textContent = formatCurrency(pricePerPiece);
    } else {
      resPricePerPiece.textContent = "—";
    }

    // Section 3: Total SQM Calculation
    resNumMats.textContent = matsState.valid
      ? matsState.value.toLocaleString("en-IN")
      : "—";

    if (sqmPerMat !== null && matsState.valid) {
      const totalSqm = matsState.value * sqmPerMat;
      resTotalSqm.textContent = `${formatSqm(totalSqm)} SQM`;
    } else {
      resTotalSqm.textContent = "—";
    }

    // Section 4: Area Unit Conversion
    const sqftState = validatePositiveInput(sqftInput, sqftError, "Area in SQFT");
    const sqmState = validatePositiveInput(sqmInput, sqmError, "Area in SQM");

    resSqftToSqm.textContent = sqftState.valid
      ? `${formatSqm(sqftState.value * SQFT_TO_SQM)} SQM`
      : "—";

    resSqmToSqft.textContent = sqmState.valid
      ? `${formatSqm(sqmState.value * SQM_TO_SQFT)} SQFT`
      : "—";
  }

  function handleClearConversion() {
    sqftInput.value = "";
    sqmInput.value = "";
    calculateAndRender();
  }

  function handleClear() {
    unitSelect.value = "CM";
    lengthInput.value = "";
    widthInput.value = "";
    ratePerSqmInput.value = "";
    numMatsInput.value = "";
    sqftInput.value = "";
    sqmInput.value = "";
    copyStatus.textContent = "";
    calculateAndRender();
    lengthInput.focus();
  }

  async function handleCopy() {
    const lines = [
      "Go Green Coir – Calculation Results",
      "-----------------------------------",
      `Unit: ${resUnit.textContent}`,
      `Length: ${resLength.textContent}`,
      `Width: ${resWidth.textContent}`,
      `SQM per Mat: ${resSqmPerMat.textContent}`,
      `Rate per SQM: ${resRatePerSqm.textContent}`,
      `Price per Piece: ${resPricePerPiece.textContent}`,
      `Number of Mats: ${resNumMats.textContent}`,
      `TOTAL SQM REQUIRED: ${resTotalSqm.textContent}`,
    ];
    const text = lines.join("\n");

    try {
      await navigator.clipboard.writeText(text);
      copyStatus.textContent = "Results copied to clipboard!";
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      copyStatus.textContent = "Results copied to clipboard!";
    }

    setTimeout(() => {
      copyStatus.textContent = "";
    }, 3000);
  }

  // Event listeners
  [
    unitSelect,
    lengthInput,
    widthInput,
    ratePerSqmInput,
    numMatsInput,
    sqftInput,
    sqmInput,
  ].forEach((el) => {
    el.addEventListener("input", calculateAndRender);
    el.addEventListener("change", calculateAndRender);
  });

  clearBtn.addEventListener("click", handleClear);
  clearConversionBtn.addEventListener("click", handleClearConversion);
  copyBtn.addEventListener("click", handleCopy);

  // Initial render
  calculateAndRender();
})();
