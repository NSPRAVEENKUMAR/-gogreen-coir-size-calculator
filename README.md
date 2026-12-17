# Go Green Coir – Size, Weight & Rate Calculator

A lightweight, responsive, offline-capable web calculator for **Go Green Coir** to compute mat area (SQM), weight per piece (KG), and total selling rate per piece (₹).

## Files

- `index.html` – Main webpage structure
- `styles.css` – Responsive industrial green UI styling
- `script.js` – Real-time calculation, validation, copy, and reset logic
- `README.md` – Documentation and usage instructions

## How to Use

1. Open `index.html` directly in any modern web browser (Chrome, Edge, Firefox, Safari).
2. **Section 1 – Size & SQM Calculation**:
   - Select the measurement **Unit** (`CM` or `Inch`).
   - Enter **Length** and **Width**.
   - Adjust **Weight per SQM (kg)** if needed (defaults to `2.54`).
   - Area (SQM) and Weight per Piece (KG) update automatically.
3. **Section 2 – Rate Calculation**:
   - Enter **Rate per SQM (₹)**.
   - Total Rate per Piece (₹) is calculated automatically using the Area (SQM) from Section 1.
4. Use **Copy Results** to copy a formatted summary to the clipboard, or **Clear / Reset** to start a new calculation.

## Formulas

- **CM**: `Area_sqm = (Length × Width) / 10000`
- **Inch**: `Area_sqm = Length × Width × 0.00064516`
- **Weight per Piece**: `Area_sqm × Weight_per_sqm`
- **Total Rate per Piece**: `Area_sqm × Rate_per_sqm`
