# Receipt OCR Scanner

Snap a receipt, run **Tesseract OCR**, and auto-extract expenses into a running total. Built with **React Native**, **Expo Camera / Image Picker**, and **tesseract.js**.

## Features

- Camera capture (or gallery pick) for receipt photos
- On-device OCR via Tesseract (`eng` model)
- Heuristic parsing for merchant name, total, and date
- Expense list with running USD total

## Structure

```
app/(tabs)/
  index.tsx      # expense list + summary
  capture.tsx    # camera + OCR pipeline
components/      # ExpenseRow
lib/ocr/         # Tesseract wrapper
lib/expenses/    # in-memory expense store + parser
```

## Run

```bash
npm install
npx expo start
```

OCR runs on-device; first scan downloads the Tesseract language data (~2 MB).

## Parser heuristics

The parser looks for:

- **Merchant** — first non-empty line
- **Total** — `TOTAL`, `AMOUNT`, or `$X.XX` patterns
- **Date** — `MM/DD/YYYY` or similar

Tune `parseReceiptText()` for your receipt formats.

## Tests

```bash
npm test
```

## License

MIT
