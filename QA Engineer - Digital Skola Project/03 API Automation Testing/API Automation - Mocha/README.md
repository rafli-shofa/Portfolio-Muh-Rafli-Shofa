# 📌 API Automation Testing (Mocha)

This project is an individual assignment for API Automation Testing using **Mocha, Chai, and AJV (JSON Schema Validation)**.

---

## 🎯 Objectives

* Perform API Automation Testing
* Implement GET and POST requests
* Validate responses using JSON Schema
* Practice automation testing for QA Engineer role

---

## 🚀 Test Cases

### ✅ GET Users

* File: `users.get.test.js`
* Method: GET
* Endpoint: `/users`
* Validation:

  * Status code = 200
  * JSON Schema validation

---

### ✅ POST Login

* File: `login.post.test.js`
* Method: POST
* Endpoint: `/login`
* Validation:

  * Status code = 200
  * JSON Schema validation

---

## 🛠️ Tech Stack

* Mocha (Test Framework)
* Chai (Assertion Library)
* Chai HTTP (API Testing)
* AJV (JSON Schema Validation)

---

## ⚙️ How to Run

### 🔹 Install Dependencies

```bash
npm install
```

### 🔹 Run Automation Test

```bash
npm test
```

### 🔹 Generate Report

```bash
npm run report
```

---

## 📊 Test Report

After running the report command, open:

```bash
report/index.html
```

---

## 📂 Project Structure

```bash
API Automation - Mocha/
│
├── node_modules/
├── report/
│   ├── assets/
│   ├── index.html
│   └── index.json
│
├── schema/
│   └── reqresSchema.js
│
├── test/
│   ├── login.post.test.js
│   └── users.get.test.js
│
├── package.json
├── package-lock.json
└── README.md
```

---

## 🔗 API Source

https://reqres.in/

---

## 👨‍💻 Author

* Name: Muh Rafli Shofa

---
