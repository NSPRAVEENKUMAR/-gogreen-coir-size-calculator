# Go Green Coir – Size, Rate & Total SQM Calculator

A lightweight, responsive, offline-capable web calculator for **Go Green Coir** to compute mat area (SQM per Mat), selling price per piece (₹), total SQM required for multiple mats, and Square Feet ↔ Square Meter conversions.

## Files

- `index.html` – Main webpage structure (4 sections)
- `styles.css` – Responsive industrial green UI styling
- `script.js` – Real-time calculation, validation, copy, and reset logic
- `README.md` – Documentation and usage instructions

## How to Use

1. Open `index.html` directly in any modern web browser (Chrome, Edge, Firefox, Safari).
2. **Section 1 – Size & SQM Calculation**:
   - Select the measurement **Unit** (`CM` or `Inch`).
   - Enter **Length** and **Width**.
   - **SQM per Mat** updates automatically (4 decimal places).
3. **Section 2 – Rate Calculation**:
   - Enter **Rate per SQM (₹)**.
   - **Price per Piece (₹)** is calculated automatically using **SQM per Mat** from Section 1.
4. **Section 3 – Total SQM Calculation**:
   - Enter **Number of Mats**.
   - **TOTAL SQM REQUIRED** is calculated automatically using **SQM per Mat** from Section 1.
5. **Section 4 – Area Unit Conversion**:
   - Convert **Square Feet to Square Meter (SQFT → SQM)** or **Square Meter to Square Feet (SQM → SQFT)** (4 decimal places).
   - Use **Clear Area Conversion** to reset Section 4 independently.
6. Use **Copy Results** to copy a formatted summary to the clipboard, or **Clear / Reset** to reset the entire calculator.

## Formulas

- **CM**: `SQM per Mat = (Length × Width) / 10000`
- **Inch**: `SQM per Mat = Length × Width × 0.00064516`
- **Price per Piece**: `SQM per Mat × Rate per SQM`
- **Total SQM**: `Number of Mats × SQM per Mat`
- **SQFT → SQM**: `SQM = SQFT × 0.09290304`
- **SQM → SQFT**: `SQFT = SQM × 10.7639104167`
