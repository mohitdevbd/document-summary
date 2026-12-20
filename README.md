# Document Summary

![React](https://img.shields.io/badge/React-BBFF39?style=flat-square) ![TypeScript](https://img.shields.io/badge/TypeScript-151815?style=flat-square) ![Vite](https://img.shields.io/badge/Vite-151815?style=flat-square) ![Document review](https://img.shields.io/badge/Document%20review-151815?style=flat-square)

Preview a trade document review screen with structured LC fields, key dates and follow-up actions.

[**Live preview ↗**](https://mohitdevbd.github.io/mohitdevbd/document-summary/) &nbsp; · &nbsp; [**Case study**](https://mohitdevbd.github.io/mohitdevbd/document-summary/case/) &nbsp; · &nbsp; [All projects](https://mohitdevbd.github.io/mohitdevbd/)

[![Document Summary — desktop and mobile screenshots](https://raw.githubusercontent.com/mohitdevbd/mohitdevbd/47fb55887fa94fe7d5e511b644cbcfc7dd968c1a/docs/screens/document-summary.jpg)](https://mohitdevbd.github.io/mohitdevbd/document-summary/)

## Case study · Designing a review step for trade documents

**The challenge**  
A reviewer needs to see the LC reference, amount and follow-up actions together before deciding what to check in a source document.

**Design decisions**  
I used a fixed response to develop the review layout independently of document extraction. That keeps every field and action reproducible during design reviews.

**What you can verify**  
The sample shows SAMPLE-LC-001, USD 1,125 and an order for 500 units. The follow-up asks the reviewer to verify quantity. No uploaded content is analyzed.

## Inspect the sample summary

1. Choose [sample-document.png](./sample-document.png) in the file picker.
2. Find `SAMPLE-LC-001` and **USD 1,125** in the trade details.
3. Compare the highlighted quantity of **500 units** with the suggested follow-up action.

> [!NOTE]
> Every input returns the same fictional record. The app performs no OCR, AI extraction or compliance checks. Keep confidential documents out of the file picker.

## Run locally

Use Node.js 22.13+ or 24 and npm. From the repository root, run

```bash
npm ci --legacy-peer-deps
npm run dev
```

Open the URL printed in the terminal. Run `npm run build` to create a production build.

## Explore the code

- [Fixed response](./services/gemini.ts)
- [Summary layout](./components/SummaryDisplay.tsx)

---

[More projects by Mohit](https://github.com/mohitdevbd?tab=repositories)
