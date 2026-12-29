<img src="docs/logo.svg" alt="" width="96">

# Finance Calculator demo site

Five free money calculators that run in your browser: [financecalculator.dev](https://www.financecalculator.dev/).

The site is the demo for [`@jdizm/finance-calculator`](https://github.com/JDIZM/compound-interest), a TypeScript library. Use this repository to see how a Vue app calls the library. If you only want the formulas, install the library from [npm](https://www.npmjs.com/package/@jdizm/finance-calculator).

**Status:** live, with one known problem. Start from the home page, because a direct link to a calculator page shows a 404 error. A reload of that page does the same. The site has no accounts and no server of its own.

The results are estimates. They do not include tax or fees, and they are not financial advice.

## The calculators

| Page | What it answers |
| --- | --- |
| Compound interest | How much will my money grow, with a monthly payment on top? |
| Mortgage | What do I pay each month, repayment or interest-only? |
| Savings goal | How much must I save each month, or how long will it take? |
| Early payoff | What do extra mortgage payments save? |
| FIRE | How much do I need to stop work, and when do I get there? FIRE means "financial independence, retire early". |

## Run it on your computer

You need Node.js 24. Corepack comes with it and installs the correct version of pnpm.

```sh
git clone https://github.com/JDIZM/finance-calculator.git
cd finance-calculator
corepack enable
pnpm install
pnpm dev
```

Open the address that `pnpm dev` prints.

## Commands

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the site and reload it when you change a file |
| `pnpm build` | Build the site into `dist/` |
| `pnpm preview` | Serve the build. Run `pnpm build` first |
| `pnpm type-check` | Look for type errors |
| `pnpm lint` | Run ESLint and fix what it can |
| `pnpm format` | Format `src/` with Prettier |
| `pnpm test:unit` | Run the unit tests, with coverage |
| `pnpm test:e2e` | Run the browser tests with Cypress. Run `pnpm build` first |
| `pnpm storybook` | Open the component catalogue on port 6006 |

## How it is built

The site uses [Vue 3](https://vuejs.org/) and TypeScript, with [Vike](https://vike.dev/) for the pages, Tailwind CSS for the styles and Chart.js for the chart.

| Folder | What is in it |
| --- | --- |
| `pages/` | One folder for each page. A calculator page holds its form and calls the library |
| `src/components/` | Buttons, cards, inputs and layout, with their stories and unit tests |
| `cypress/` | The browser tests |

[Development notes](docs/development.md) covers the design system, the tests and how to work on the library and the site together.

## Licence

ISC. There is no licence file in the repository yet.
