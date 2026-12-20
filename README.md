# Family Fund

![React](https://img.shields.io/badge/React-BBFF39?style=flat-square) ![TypeScript](https://img.shields.io/badge/TypeScript-151815?style=flat-square) ![Vite](https://img.shields.io/badge/Vite-151815?style=flat-square) ![Bangla UI](https://img.shields.io/badge/Bangla%20UI-151815?style=flat-square)

A Bangla dashboard for exploring family contributions, member balances and payment history.

[**Live preview ↗**](https://mohitdevbd.github.io/mohitdevbd/family-fund/) &nbsp; · &nbsp; [**Case study**](https://mohitdevbd.github.io/mohitdevbd/family-fund/case/) &nbsp; · &nbsp; [All projects](https://mohitdevbd.github.io/mohitdevbd/)

[![Family Fund — desktop and mobile screenshots](https://raw.githubusercontent.com/mohitdevbd/mohitdevbd/47fb55887fa94fe7d5e511b644cbcfc7dd968c1a/docs/screens/family-fund.jpg)](https://mohitdevbd.github.io/mohitdevbd/family-fund/)

## Case study · Making contributions readable in Bangla

**The challenge**  
A family fund organizer needs the whole group’s balances, while each member typically wants to understand their own payment history.

**Design decisions**  
I arranged the Bangla interface around an administrator overview and a focused member dashboard. Individual payment entries give context to each balance.

**What you can verify**  
Use the sample administrator to inspect a member card, then open the member view. Compare the group figures with the individual history using only the fictional records.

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
