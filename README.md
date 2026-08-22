# 🛡️ RazorSentinel

## Intelligent Transaction Security & AI Risk Detection Platform

RazorSentinel is a full-stack transaction security platform that analyzes financial transactions, detects suspicious behavior, and identifies potential fraud using **behavior-based risk analysis and machine learning**.

The system learns a user's normal transaction behavior, including transaction amount, location, device, and transaction time. New transactions are then analyzed and assigned a **risk score** and **risk level**.

---

## 🚀 Live Demo

🔗 https://razor-sentinel.vercel.app/

---

## ✨ Features

- 🔐 JWT-based authentication
- 👤 User profile and behavioral history
- 💳 Transaction creation and analysis
- 🧠 Behavior-based risk detection
- 🤖 Machine Learning prediction
- 📊 Risk score calculation
- 🚨 LOW / MEDIUM / HIGH / CRITICAL risk levels
- 📍 Location anomaly detection
- 💻 Device anomaly detection
- 🕐 Unusual transaction time detection
- 💰 Transaction amount deviation detection
- 📈 Security dashboard
- 🔎 Detailed risk analysis
- 🕵️ Investigation system
- 📱 Responsive user interface

---

## 🧠 How RazorSentinel Works

RazorSentinel creates a behavioral profile for each user based on their previous transactions.

The system learns:

- Average transaction amount
- Usual transaction locations
- Known devices
- Usual transaction hours
- Previous transaction history

When a new transaction is submitted, it is compared against the user's historical behavior.

```text
                 New Transaction
                        │
                        ▼
              ┌──────────────────┐
              │ Transaction Data │
              └────────┬─────────┘
                       │
          ┌────────────┼────────────┐
          ▼            ▼            ▼
       Amount       Location      Device
          │            │            │
          └────────────┼────────────┘
                       ▼
              Behavioral Analysis
                       │
                       ▼
                Risk Calculation
                       │
                       ▼
                ML Prediction
                       │
                       ▼
              Final Risk Result
                       │
          ┌────────────┴────────────┐
          ▼                         ▼
      Risk Score                Risk Level
````

---

## 📊 Risk Scoring

RazorSentinel currently evaluates four major risk factors.

| Risk Factor        | Maximum Score |
| ------------------ | ------------- |
| Transaction Amount | 40            |
| Location           | 25            |
| Device             | 25            |
| Transaction Time   | 10            |
| **Total**          | **100**       |

### Risk Levels

|    Score | Risk Level  |
| -------: | ----------- |
|   0 - 24 | 🟢 LOW      |
|  25 - 49 | 🟡 MEDIUM   |
|  50 - 74 | 🟠 HIGH     |
| 75 - 100 | 🔴 CRITICAL |

---

## 💰 Amount Risk

The transaction amount is compared with the user's average transaction amount.

For example:

```text
Average transaction = ₹500
New transaction     = ₹5,000

Ratio = 10x
```

A large deviation from the user's normal spending behavior increases the risk score.

---

## 📍 Location Risk

The system stores the user's usual transaction locations.

If a transaction occurs from an unknown location, additional risk points are added.

```text
Known location     → No additional risk
Unknown location   → +25 risk
```

---

## 💻 Device Risk

The system remembers devices previously used by the user.

```text
Known device       → No additional risk
Unknown device     → +25 risk
```

---

## 🕐 Time Risk

The system also learns the hours during which the user normally performs transactions.

If a transaction happens outside the user's usual transaction hours, additional risk points are added.

```text
Usual transaction time   → No additional risk
Unusual transaction time → +10 risk
```

---

## 🤖 Machine Learning

RazorSentinel includes a Python-based Machine Learning service.

The Node.js backend communicates with the Python ML service when a transaction is analyzed.

The ML layer is designed to provide an additional prediction alongside the rule-based risk engine.

### ML Technologies

* Python
* Pandas
* Scikit-learn
* Joblib

---

## 📈 Security Dashboard

The dashboard provides a centralized view of the user's transaction security.

It displays:

* Overall risk score
* Total analyzed transactions
* High-risk transactions
* Account security status
* Recent transactions
* Risk profile

---

## 🔎 Transaction Analysis

Users can analyze a transaction and receive:

```text
Risk Score
Risk Level
Risk Factors
ML Prediction
Transaction Details
```

Example:

```text
Amount Risk       → 10
Location Risk     → 25
Device Risk       → 25
Time Risk         → 0

Total Risk Score  → 60
Risk Level        → HIGH
```

The goal is to make the result **explainable**, rather than simply returning "fraud" or "not fraud".

---

## 🧠 Behavioral Profile

RazorSentinel continuously builds a behavioral profile for each user.

Example:

```text
Average Transaction Amount
Usual Locations
Known Devices
Usual Transaction Hours
Transaction Count
Behavior History
```

As more transactions are analyzed, the system can use the user's previous behavior to make future risk analysis more personalized.

---

## 🏗️ System Architecture

```text
                  ┌──────────────────────┐
                  │      React.js        │
                  │      Frontend        │
                  └──────────┬───────────┘
                             │
                             │ REST API
                             ▼
                  ┌──────────────────────┐
                  │   Node.js + Express  │
                  │       Backend        │
                  └───────┬────────┬─────┘
                          │        │
                          │        │ ML Request
                          │        ▼
                          │  ┌─────────────┐
                          │  │ Python ML   │
                          │  │   Service   │
                          │  └─────────────┘
                          │
                          ▼
                  ┌──────────────────────┐
                  │       MongoDB        │
                  │       Database       │
                  └──────────────────────┘
```

---

## 🛠️ Tech Stack

### Frontend

* React.js
* JavaScript
* Tailwind CSS
* Axios
* React Router

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* bcrypt

### Machine Learning

* Python
* Pandas
* Scikit-learn
* Joblib

### Deployment

* Vercel
* Render
* MongoDB Atlas

### Tools

* Git
* GitHub
* VS Code
* Postman

---

## 📂 Project Structure

```text
RazorSentinel/
│
├── client/
│   └── ...
│
├── server/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── server.js
│
├── ml/
│   ├── predict.py
│   └── ...
│
├── requirements.txt
├── package.json
└── README.md
```

---

## ⚙️ Local Setup

### 1. Clone the Repository

```bash
git clone https://github.com/rohitps7877/RazorSentinel.git
```

```bash
cd RazorSentinel
```

### 2. Install Dependencies

Install Node.js dependencies:

```bash
npm install
```

Install Python dependencies:

```bash
pip install -r requirements.txt
```

### 3. Environment Variables

Create a `.env` file and configure:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
```

Never commit your `.env` file to GitHub.

### 4. Start the Backend

```bash
npm start
```

For development:

```bash
npm run dev
```

### 5. Start the Frontend

```bash
npm start
```

---

## 🔌 API Endpoints

### Authentication

```text
POST /api/auth/register
POST /api/auth/login
```

### Users

```text
GET /api/users/:userId
```

### Transactions

```text
GET /api/transactions
POST /api/transactions
```

### Investigations

```text
GET /api/investigations/pending
```

---

## 🔐 Security

RazorSentinel uses:

* JWT authentication
* Password hashing
* Protected API routes
* Environment variables for secrets
* User-specific transaction access
* Backend-side risk analysis

Sensitive credentials are not stored directly in the source code.

---

## 📱 Responsive Design

The application is designed to work across:

* 💻 Desktop
* 💻 Laptop
* 📱 Mobile
* 📟 Tablet

---

## 🎯 Project Objective

The main objective of RazorSentinel is to create an intelligent transaction security system capable of:

1. Understanding normal user transaction behavior.
2. Detecting unusual transaction patterns.
3. Calculating an explainable risk score.
4. Classifying transactions by risk level.
5. Using Machine Learning for additional prediction.
6. Helping users identify potentially suspicious transactions.

---

## 🔮 Future Improvements

* Real-time fraud detection
* Advanced anomaly detection
* Automatic ML model retraining
* Real-time transaction alerts
* Email/SMS notifications
* Advanced investigation workflows
* Admin dashboard
* Risk trend graphs
* More behavioral features
* Improved ML models
* Production-grade ML deployment

---

## 🧪 Example Workflow

```text
Register
   ↓
Login
   ↓
Receive JWT
   ↓
Create Transaction
   ↓
Analyze Transaction
   ↓
Behavioral Risk Analysis
   ↓
ML Prediction
   ↓
Calculate Final Risk
   ↓
Store Result
   ↓
Display on Dashboard
```

---

## 👨‍💻 Developer

### Rohit Pratap Singh

GitHub:
[https://github.com/rohitps7877](https://github.com/rohitps7877)

---

## 📄 License

This project was developed for educational, internship, and demonstration purposes.

---

# 🛡️ RazorSentinel

### Analyze. Detect. Protect.

> Secure your money. Trust every transaction.
