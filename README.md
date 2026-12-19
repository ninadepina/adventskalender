# 🎄 Adventskalender 2026

**24 days. 24 surprises. One countdown to Christmas.**

A little Christmas magic, wrapped up in an interactive advent calendar. Open a new door every day in December and discover a surprise inspired by a different country around the world.

<br>

## ✨ Live demo

🔗 **[Visit the advent calendar](https://adventskalender-nine-teal.vercel.app/)**

<br>

## 🎁 What's inside?

| Feature                    | Description                                                                                     |
| :------------------------- | :---------------------------------------------------------------------------------------------- |
| 🎄 **24 unique doors**     | A new surprise to discover every day until Christmas.                                           |
| 🔒 **Daily unlocking**     | Doors unlock automatically on their corresponding day in December.                              |
| 🌍 **Around the world**    | Each door reveals a different country, complete with its flag and a little hint of its culture. |
| 💾 **Saved progress**      | Already opened a door? It'll stay marked as opened, even after refreshing the page.             |
| ⏳ **Christmas countdown** | A live countdown showing exactly how long until Christmas.                                      |
| ✨ **Festive details**     | Seasonal colours, playful decorations and little animations to bring everything together.       |

<br>

## 🛠️ Built with

<code>HTML5</code> · <code>CSS3</code> · <code>TypeScript</code> · <code>LocalStorage</code>

Typography: [Manrope](https://fonts.google.com/specimen/Manrope) & [Fraunces](https://fonts.google.com/specimen/Fraunces)

<br>

## 🚀 Getting started

Want to run the calendar locally? Here's how.

**1. Clone the repository**

```bash
git clone https://github.com/ninadepina/adventskalender.git
cd adventskalender
```

**2. Install dependencies**

```bash
npm install
```

**3. Compile TypeScript**

The website uses TypeScript for its functionality. Compile the source files into JavaScript using the TypeScript compiler:

```bash
npx tsc
```

This generates the compiled JavaScript in the `dist/` directory, which is loaded by `index.html`.

**4. Start the website**

Open `index.html` using a local development server, such as the VS Code Live Server extension.

<br>

## 🧪 Developer shortcuts

Christmas doesn't have to come once a year. A few URL parameters make it possible to test the calendar whenever you like.

| Parameter          | What it does                                                 |
| :----------------- | :----------------------------------------------------------- |
| `?mode=preview`    | Unlocks all 24 doors, regardless of the current date.        |
| `?date=2026-12-05` | Simulates December 5th, allowing you to test a specific day. |
| `?mode=close`      | Resets the saved progress by clearing all opened doors.      |

**Examples:**

```text
https://your-site.com/?mode=preview
https://your-site.com/?date=2026-12-05
https://your-site.com/?mode=close
```

<br>

## 📁 Project structure

```text
adventskalender/
├── index.html          # Main HTML structure
├── style.css           # Styling and animations
├── main.ts             # Calendar logic and interactions
├── dist/
│   └── main.js         # Compiled JavaScript
├── package.json        # Project configuration
└── tsconfig.json       # TypeScript configuration
```

<br>

## 🎅 A little Christmas project

Made with code, a bit of creativity and 24 reasons to look forward to Christmas.

**Created by [Nina Vens](https://github.com/ninadepina)**
