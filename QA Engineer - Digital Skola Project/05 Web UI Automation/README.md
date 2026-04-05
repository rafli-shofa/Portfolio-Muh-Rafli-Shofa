# Web UI Automation - SauceDemo

A professional automated testing suite for [SauceDemo](https://www.saucedemo.com/) using **Selenium WebDriver** with **Mocha** and **Chai**. This project implements modern automation patterns including **Page Object Model (POM)** and **Visual Regression Testing**.

---

## 🛠️ Tech Stack & Tools
- **Language**: JavaScript (Node.js)
- **Test Runner**: [Mocha](https://mochajs.org/)
- **Assertion Library**: [Chai](https://www.chaijs.com/)
- **Browser Driver**: [Selenium WebDriver](https://www.selenium.dev/documentation/webdriver/)
- **Visual Testing**: `pixelmatch` & `pngjs`
- **Reporting**: [Mochawesome](https://github.com/adamgruber/mochawesome)

---

## 🚀 Key Features
- **Modular Architecture**: Separation of Page Objects, Actions, and Test Specs.
- **Visual Regression**: Pixel-perfect UI comparison to detect layout shifts.
- **Stable Execution**: Optimized Chrome configurations (Incognito, Disabled Automation Flags) to prevent security popups.
- **Detailed Reports**: Automated HTML reports generated after every execution.

---

## 📂 Getting Started

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher)
- Google Chrome Browser

### 2. Installation
Clone the repository and install dependencies:
```bash
git clone <your-repository-url>
cd 05-web-ui-automation
npm install

### 3. Running the Tests
npm test

👤 Author
Muh Rafli Shofa