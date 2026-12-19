# 💰 Smart Expense Tracker

A full-stack web application that helps users manage daily expenses, track spending habits and set monthly budget goals.

## About the Project

I worked on this project to improve my practical knowledge of full-stack development. It allows users to manage their expenses, monitor monthly spending and visualize financial activities through a simple and interactive dashboard.

## Features

- User registration and login
- Add, edit and delete expenses
- Category-wise expense tracking
- Monthly budget and goal management
- Expense visualization through charts
- Indian Rupee (₹) currency support
- Simple and responsive user interface

## Technologies Used

- Python
- FastAPI
- React.js
- TypeScript
- Tailwind CSS
- PostgreSQL
- SQLAlchemy
- REST APIs

## How to Run the Project

### 1. Clone this repository

```bash
git clone https://github.com/stutii-15/smart-expense-tracker.git
cd smart-expense-tracker
```

### 2. Set up the backend

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

### 3. Configure the database

Create a PostgreSQL database named `smart_expenses`.

Create a `.env` file inside the backend folder:

```env
POSTGRES_USER=postgres
POSTGRES_PASSWORD=your_password
POSTGRES_DB=smart_expenses
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
JWT_SECRET=your_generated_secret
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60
```

Generate a JWT secret:

```bash
python -c "import secrets; print(secrets.token_hex(32))"
```

### 4. Run the backend

```bash
python -m alembic upgrade head
python -m uvicorn app.main:app --reload --port 8080
```

### 5. Set up the frontend

Open a new terminal from the project root.

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_BASE_URL=http://localhost:8080/api/v1
```

Run the application:

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

## What I Learned

- Basics of full-stack web development.
- Connecting frontend and backend using REST APIs.
- Database configuration and management using PostgreSQL.
- User authentication and environment variable configuration.
- Debugging and resolving application errors.
- Customizing user interfaces using React and Tailwind CSS.

## Project By

**Stuti Bastwade**

Electronics and Computer Engineering Student

[GitHub Profile](https://github.com/stutii-15)

<img width="1917" height="934" alt="image" src="https://github.com/user-attachments/assets/de6d36c7-0784-4f7b-b8bf-2ef2cba28fd7" />

<img width="1559" height="913" alt="image" src="https://github.com/user-attachments/assets/1eb07c29-4637-49cf-bb10-3b7a889d4250" />


<img width="1800" height="920" alt="image" src="https://github.com/user-attachments/assets/d89b7208-64ac-4c32-a19c-660f2c465ec8" />

<img width="1622" height="715" alt="image" src="https://github.com/user-attachments/assets/ebe2cdbd-5a9f-473b-bcf2-490a6f5b71e5" />

<img width="1560" height="719" alt="image" src="https://github.com/user-attachments/assets/cace8b7c-5c66-46a9-9838-87c64b0ef630" />

<img width="1331" height="800" alt="image" src="https://github.com/user-attachments/assets/4a4b7d3f-f693-437d-bda3-481d24ebabbb" />


<img width="1532" height="909" alt="image" src="https://github.com/user-attachments/assets/b2a210cb-2dfe-400a-925b-424080beba62" />

<img width="1919" height="933" alt="image" src="https://github.com/user-attachments/assets/297a5998-521b-4b53-a2dd-1d412c72f7e5" />

<img width="1915" height="919" alt="image" src="https://github.com/user-attachments/assets/0e2b8e35-c92a-425b-b24b-b707dba3d7b8" />




## Acknowledgement

This project is based on the original [Smart Expense Tracker](https://github.com/carnosys/smart-expense-tracker) by carnosys and has been customized for learning and practical development experience.

---

*This project is intended for educational and personal expense management purposes.*
