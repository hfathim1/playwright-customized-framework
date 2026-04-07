🚀 Playwright Automation Framework (TypeScript)

📌 Overview

This is a Playwright + TypeScript automation framework built using:

- Page Object Model (POM)
- Custom reusable utilities package
- Automatic screenshot capture for every step
- Scalable and maintainable structure

---

🧰 Tech Stack

- Playwright
- TypeScript
- Node.js

---

📁 Project Structure

.
├── pages/              # Page Object classes
├── tests/              # Test files
├── playwright.config.ts
├── package.json
├── tsconfig.json
└── README.md

---

⚙️ Setup Instructions

1️⃣ Clone the repository

git clone https://github.com/<your-username>/<repo-name>.git
cd <repo-name>

2️⃣ Install dependencies

npm install

3️⃣ Install Playwright browsers

npx playwright install

---

▶️ Run Tests

npx playwright test

---

📊 View Report

npx playwright show-report

---

📸 Features

- ✅ Page Object Model (POM)
- ✅ Reusable utilities (custom npm package)
- ✅ Automatic screenshots after each step
- ✅ HTML reports with attachments
- ✅ Clean and scalable framework

---

🧪 Sample Test

test('Login Test', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigate();
  await loginPage.login('Admin', 'admin123');
});

---

📦 Custom Package

This project uses a private package:

@private/playwright-utils

Used for:

- Step-level screenshots
- Page wrapper utilities

---

👩‍💻 Author

Fathima Rahman

---