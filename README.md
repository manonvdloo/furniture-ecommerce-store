## Manon's setup guide

Step 1: Create Folder on Desktop applewebsite
Step 2: Vite & Tailwind & React installation instructions here: https://v3.tailwindcss.com/docs/guides/vite
Step 3: npm create vite@latest my-project -- --template react
------but change my-project for ./ so that it installs in the apple*website folder
Step 4: npm install
Step 5: npm install -D tailwindcss@3 postcss autoprefixer
Step 6: npx tailwindcss init -p
Step 7: tailwind.config.js and replace: content[]\*/
//content: [
// "./index.html",
// "./src/\*\*/*.{js,ts,jsx,tsx}",
// ],
/\*
Step 8: index.css, Remove everything and paste this:
@tailwind base;
@tailwind components;
@tailwind utilities;
Step 9: App.jsx - remove everything in return statement and paste

<h1 className="text-3xl font-bold underline">
Hello world!
</h1>
Step 10: In App.jsx removes all import and counter stuff, change to ES6+ Arrow function
Step 11: Change to ES6 plus arrow function
Step 12: delete App.css from explorer directory
Step 13: Restart VS code
Step 14: npm run dev
Result: Hello World underlined and bold in left corner

## Extend Google Font
Step 1: Add embed code to index.html inside <head> tag below <title>
<!--Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap" rel="stylesheet">
  </head>

Step 2: Tailwind.config.js extend font

theme: {
    extend: {
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
      },
    },
  },

Step 3: Use as font-inter