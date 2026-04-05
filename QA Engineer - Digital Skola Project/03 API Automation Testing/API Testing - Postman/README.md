# 📌 API Testing - Postman Collection

This project is an individual assignment for API Testing using Postman.

---

## 📖 Task Description

The objective of this project is to perform API testing by creating a Postman collection with the following requirements:

1. Create a collection with the format:
   **"Name – Batch 14"**

2. Create sample API requests from:
   https://belajar-bareng.onrender.com/

   * 1 GET request → Get Users
   * 1 POST request → Login

3. Store the token (response from Login) into a collection variable

4. Use the token in the Authorization header for the next request (GET Users)

5. Add assertions in each request:

   * Status code validation
   * Response body validation

6. Export the collection along with variables in `.json` format

---

## 🔗 Postman Collection

You can access the Postman collection via the link below:

https://www.postman.com/test-for-muh-rafli-shofa-manual-testing-sqa/workspace/muh-rafli-shofa-api-testing/collection/45959639-d9dbade1-f703-43da-bef5-a06eb0c1d59e?action=share&source=copy-link&creator=45959639

---

## 🚀 API Endpoints

### 🔹 POST Login

* Endpoint: `/login`
* Method: POST
* Description: Used to authenticate user and retrieve token

---

### 🔹 GET Users

* Endpoint: `/users`
* Method: GET
* Description: Retrieve list of users using Bearer token

---

## 🔐 Authorization

This project uses **Bearer Token** authentication.

The token is:

* Retrieved from Login response
* Stored as a collection variable: `{{token}}`
* Used in request header:

```
Authorization: Bearer {{token}}
```

---

## ✅ Test Assertions

Each request includes:

* ✔️ Status Code Validation (e.g., 200 OK)
* ✔️ Response Body Validation

---

## ⚙️ How to Use

1. Open the Postman collection link above
2. Run the **Login request** first
3. Token will be stored automatically
4. Run the **Get Users request**

---

## 📂 Project Output

* Postman Collection (.json file)

---

## 👨‍💻 Author

* Name: Muh Rafli Shofa

---
