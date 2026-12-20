# Family Fund

![React](https://img.shields.io/badge/React-BBFF39?style=flat-square) ![TypeScript](https://img.shields.io/badge/TypeScript-151815?style=flat-square) ![Vite](https://img.shields.io/badge/Vite-151815?style=flat-square) ![Bangla UI](https://img.shields.io/badge/Bangla%20UI-151815?style=flat-square)

A Bangla dashboard for exploring family contributions, member balances and payment history.

## Trace a contribution

1. Choose the administrator profile with `01000000000` to see the fund overview.
2. Open a member card and review the payment history alongside the balance.
3. Choose `01000005678` to explore the member dashboard and compare its scope with the administrator view.

> [!NOTE]
> The numbers select fictional profiles. The app uses local sample records and has no live cloud ledger. Keep personal and financial information out of the forms.

## Run locally

Use Node.js 22.13+ or 24 and npm. From the repository root, run

```bash
npm ci --legacy-peer-deps
npm run dev
```

Open the URL printed in the terminal. Run `npm run build` to create a production build.

## Explore the code

- [Sample records](./src/data/mockData.ts)
- [Payment history](./src/components/PaymentHistory.tsx)

---

[More projects by Mohit](https://github.com/mohitdevbd?tab=repositories)
