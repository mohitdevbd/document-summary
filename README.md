# Document Summary

![React](https://img.shields.io/badge/React-BBFF39?style=flat-square) ![TypeScript](https://img.shields.io/badge/TypeScript-151815?style=flat-square) ![Vite](https://img.shields.io/badge/Vite-151815?style=flat-square) ![Document review](https://img.shields.io/badge/Document%20review-151815?style=flat-square)

Preview a trade document review screen with structured LC fields, key dates and follow-up actions.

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
