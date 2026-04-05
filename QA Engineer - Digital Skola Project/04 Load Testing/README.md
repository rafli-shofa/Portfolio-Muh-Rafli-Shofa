# 🚀 Load Testing Project - K6

## 📌 Project Description

This project is an individual assignment to perform **performance testing (load testing)** using **K6** on the API from the following website:

👉 https://belajar-bareng.onrender.com/

The testing scenario focuses on **API request chaining**, response validation, and generating reports in both CLI and HTML formats.

---

## 🛠️ Tools & Technology

* K6 (Load Testing Tool)
* Node.js
* k6-html-reporter
* Visual Studio Code

---

## 📂 Project Structure

04-load-testing/
├── config/
│   └── endpoint.js
├── dist/
│   ├── bundle.js
│   └── index.js
├── reports/
│   ├── reports.js
│   └── reports.html
├── spec/
│   └── load.test.js
└── README.md
```

---

## ⚙️ Testing Scenario

### 🔗 API Request Chaining

#### 1. Login API

* Method: POST
* Endpoint: `/login`
* Body:

{
  "username": "admin",
  "password": "admin"
}
```

#### 2. Get Users API

* Method: GET
* Endpoint: `/users`
* Header:

{
  "Authorization": "Bearer <token>"
}

The token is retrieved from the login response and used for the next request.

---

## ✅ Validation

Each request is validated with the following conditions:

* Status Code = **200**
* Response Time < **1000 ms (1 second)**

---

## 🔄 Load Test Configuration

export const options = {
  vus: 10,
  duration: '10s',
};

---

## ▶️ How to Run the Project

### 1. Run Load Test

k6 run spec/load.test.js

Output:

* CLI report displayed in the terminal

---

### 2. Generate HTML Report

```
node reports/reports.js
```

Output:

* HTML report generated at `reports/reports.html`

---

## 🎯 Result & Analysis

Based on the load testing results:

* The API successfully handled requests with **10 Virtual Users**
* Response time remained under **1 second**
* No significant errors were observed during the test execution

---

## 👤 Author

**Muh Rafli Shofa**
