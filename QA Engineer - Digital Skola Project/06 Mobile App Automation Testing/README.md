# 06 Mobile App Automation Testing: Advanced Mobile Testing with Appium

This repository contains an automated mobile testing project for the **ApiDemos-debug.apk** application. The project is built using **WebdriverIO**, **Appium**, and **TypeScript**, following the **Page Object Model (POM)** architectural pattern.

## 📋 Test Scenarios
The automation script covers the following flow:
1.  **Launch** the `ApiDemos-debug.apk` application.
2.  **Navigate** through the menu: `App` > `Alert Dialogs` > `Text Entry Dialog`.
3.  **Input** custom values into the **"Name"** and **"Password"** fields.
4.  **Verify** (Assert) that the data entered into the fields matches the expected input values.

## 🛠️ Tech Stack
- **Test Framework:** WebdriverIO (WDIO)
- **Programming Language:** TypeScript
- **Automation Driver:** Appium (UiAutomator2)
- **Test Runner:** Mocha
- **Reporting:** Allure Reporter
- **Design Pattern:** Page Object Model (POM)

## 🚀 Getting Started

### 1. Prerequisites
Before running the tests, ensure you have the following installed:
- **Node.js** (LTS version recommended)
- **Java JDK** & **Android SDK** (Environment variables configured)
- **Appium Server** (or use the WDIO Appium Service)
- An active **Android Emulator** or Physical Device

### 2. Installation
Clone this repository, navigate to the project directory, and install the dependencies:
```bash
npm install

### 3. Running the Tests
Run All Tests: npm run wdio
Run Specific Demo Script: npm run demo
Generate & View Allure Report: npm run serve
Generate Static Report Folder: npm run generate

👤 Author
Muh Rafli Shofa