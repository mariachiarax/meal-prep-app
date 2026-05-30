# 🥗 Chiara's Meal Prep App — Deploy Guide

## What you're getting
A PWA (Progressive Web App) — works like a real app on your phone, 
saves your shopping list permanently, works offline, and you can update 
the meals any time by editing `src/data.js`.

---

## Step 1 — Get the code onto GitHub (5 mins)

1. Go to **github.com** and create a free account if you don't have one
2. Click the **+** icon → **New repository**
3. Name it `meal-prep-app`, leave it Public, click **Create repository**
4. On your computer, unzip the folder I gave you
5. Open **Terminal** (Mac) or **Command Prompt** (Windows), navigate to the folder:
   ```
   cd path/to/mealprep-app
   ```
6. Run these commands one by one:
   ```
   git init
   git add .
   git commit -m "first version"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/meal-prep-app.git
   git push -u origin main
   ```
   (replace YOUR-USERNAME with your GitHub username)

---

## Step 2 — Deploy to Vercel (5 mins, free)

1. Go to **vercel.com** → sign up with your GitHub account
2. Click **Add New Project**
3. Find and select your `meal-prep-app` repository
4. Leave all settings as default — Vercel detects React automatically
5. Click **Deploy**
6. In ~1 minute you'll get a URL like `meal-prep-app.vercel.app`

---

## Step 3 — Add to your iPhone home screen

1. Open the URL in **Safari** (must be Safari, not Chrome)
2. Tap the **Share** button (box with arrow pointing up)
3. Scroll down and tap **Add to Home Screen**
4. Name it "Meal Prep" → tap **Add**

It now lives on your home screen like a real app! 🎉

---

## Step 4 — Updating meals in future

To update a meal, edit the file `src/data.js` — each meal has this structure:

```js
{ 
  day: "Mon", 
  name: "My New Meal", 
  icon: "🥗", 
  color: "#4a7c59",
  components: ["ingredient 1", "ingredient 2"],
  steps: ["Step 1", "Step 2"],
  nutrition: "~350 kcal · 15g protein",
  ...
}
```

After editing, push to GitHub:
```
git add .
git commit -m "updated week 2 lunch"
git push
```

Vercel will auto-redeploy in ~30 seconds. ✅

---

## Troubleshooting

**"command not found: git"** → Download Git from git-scm.com  
**"command not found: npm"** → Download Node.js from nodejs.org  
**App not installing on iPhone** → Must use Safari, not Chrome  
**Shopping list not saving** → Make sure you're using the deployed URL, not opening the file directly
