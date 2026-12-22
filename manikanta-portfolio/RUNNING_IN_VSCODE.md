# Running the portfolio in VS Code

This is a TanStack Start project (React + TypeScript + Tailwind CSS). It is not
plain HTML, so it cannot be opened by double-clicking a file: it has to be
installed once and then started with a command.

## 1. Install the tools (one time)

1. **Node.js 22 or newer** (the LTS version): https://nodejs.org
   This also installs `npm`.
2. **VS Code**: https://code.visualstudio.com

Check that Node.js is installed by opening a terminal and running:

```sh
node -v
```

It should print a version starting with `v22` or higher.

## 2. Open the project

1. Unzip `manikanta-portfolio.zip`.
2. In VS Code choose **File → Open Folder…** and pick the unzipped
   `manikanta-portfolio` folder (the one that contains `package.json`).

## 3. Install the project's packages (one time)

Open the terminal inside VS Code with **Terminal → New Terminal**, then run:

```sh
npm install
```

This takes a minute or two and creates a `node_modules` folder.

## 4. Start the site

```sh
npm run dev
```

The terminal prints an address, normally:

```
http://localhost:8080/
```

Hold Ctrl (Cmd on Mac) and click it, or paste it into your browser. If port
8080 is busy the terminal prints a different number: use that one.

Leave the terminal running while you work. The page updates by itself each time
you save a file. Press **Ctrl + C** in the terminal to stop the site.

## 5. Editing your details

Everything the site says is in one file:

```
src/content/portfolio.ts
```

Anything set to `null` (or an empty list `[]`) shows on the site as a dashed
"Add…" chip. Replace it with your real detail, for example:

```ts
email: "you@example.com",
github: "https://github.com/your-username",
linkedin: "https://www.linkedin.com/in/your-profile",
```

Other useful places:

| What                         | Where                              |
| ---------------------------- | ---------------------------------- |
| Your photo                   | `public/manikanta-portrait.jpeg`   |
| Your resume                  | `public/E_Manikanta_Resume.pdf`    |
| Colours, fonts, animations   | `src/styles.css`                   |
| Page sections                | `src/components/portfolio/`        |
| The page itself              | `src/routes/index.tsx`             |

To swap the photo or resume, replace the file in `public/` and keep the same
file name.

## What works on your computer and what does not

- Works: the whole design, animations, menu, project filters, your photo and
  the Download Resume button.
- **Does not work locally: the contact form.** Saving messages and emailing
  them needs private keys that only exist on Lovable, so on your computer the
  form shows "Your message could not be sent". It works on the published
  Lovable site.

## Other commands

```sh
npm run build   # make the production version
npm run test    # run the project's tests
```

## Troubleshooting

- **`npm` is not recognized**: Node.js is not installed, or VS Code was open
  while you installed it. Close and reopen VS Code.
- **Errors during `npm install`**: delete the `node_modules` folder and run
  `npm install` again.
- **Blank page or old content**: stop the site with Ctrl + C, run
  `npm run dev` again and refresh the browser.

## Difference from the Lovable version

In Lovable the photo and resume are stored on Lovable's file hosting. In this
copy they sit in the `public/` folder instead, so they load on your computer.
