# 🛡️ SafeGuard: The "Is This a Scam?" Checker

A full-stack web application designed to act as a digital safety net for vulnerable and elderly users. It leverages Google's Gemini AI to analyze suspicious text messages and emails, instantly warning users if they are being targeted by phishing attempts.

## ✨ Features

- **AI-Powered Analysis:** Uses the `gemini-2.5-flash` model to analyze text and detect high-pressure tactics, malicious URLs, and common scam patterns.
- **Accessible UI/UX:** A highly responsive, high-contrast React interface explicitly designed for elderly users (large fonts, clear color-coded results, simple inputs).
- **Audit Logging:** Saves all scam attempts to a PostgreSQL database (without logging sensitive user info) to allow caregivers to track targeting trends.
- **Layered Architecture:** Built with industry-standard Separation of Concerns (Controllers, Services, Routes) for high scalability.

## 🛠️ Tech Stack

- **Frontend:** React, Vite, CSS (Responsive Flexbox)
- **Backend:** Node.js, Express.js
- **Database:** PostgreSQL (pg)
- **AI Integration:** Google Generative AI SDK (Gemini)
- **Documentation:** Swagger/OpenAPI

## 🚀 Getting Started

### Prerequisites

- Node.js installed
- PostgreSQL installed and running
- A free [Google Gemini API Key](https://aistudio.google.com/)

### Installation

1. **Clone the repository:**

   ```bash
   git clone [https://github.com/yeshwantmauzo/scam-checker.git](https://github.com/yeshwantmauzo/scam-checker.git)
   cd scam-checker

   ```

2. **Setup the Database:**
   Create a PostgreSQL database named scamchecker and run the following SQL command:
   CREATE TABLE scam_logs (
   id SERIAL PRIMARY KEY,
   submission_type VARCHAR(50) NOT NULL,
   gemini_status VARCHAR(50) NOT NULL,
   explanation TEXT NOT NULL,
   submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );

3. **Configure Environment Variables:**
   Create a .env file in the root directory and add:
   PORT=3000
   GEMINI_API_KEY=your_api_key_here
   DATABASE_URL=postgresql://username:password@localhost:5432/scamchecker

4. **Install Backend Dependencies & Run:**
   npm install
   node server.js

5. **Install Frontend Dependencies & Run:**
   Open a second terminal:
   cd frontend
   npm install
   npm run dev

Project Structure
/frontend - React application (Vite)

/config - Database connection settings

/controllers - Express route handlers

/routes - API routing definitions

/services - AI integration logic (Gemini)
