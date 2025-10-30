# 🧩 Customer Search Application

A **configuration-driven React application** that allows users to search and view customer records dynamically.

This project focuses on scalability — meaning adding or modifying fields can be done via configuration files without changing component logic.

---

## 🚀 Features

- **Configuration-based search form** — Define fields in config, not in components
- **JSON Server mock API** for sample data
- **Dynamic and reusable UI components**
- **Loading and error handling states**
- **Easy scalability** for adding new search fields

---

## 🛠️ Tech Stack

- **Frontend:** React + TypeScript + Vite
- **Backend (Mock):** JSON Server
- **Styling:** Tailwind CSS
- **Language:** TypeScript

---

## ⚙️ How to Run the Application

### 1️⃣ Clone the repository

```bash
git clone https://github.com/garadshubham928/Customer-Search-Application.git
cd Customer-Search-Application
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Start the mock backend (JSON Server)

```bash
npm run mock
```

This command runs the `db.json` file using JSON Server at `http://localhost:3000`.

### 4️⃣ Start the frontend (React App)

```bash
npm run dev
```

Runs the Vite development server on `http://localhost:5173`.

**Now open your browser and visit:**  
👉 **http://localhost:5173**

---

## 🧠 Configuration-Driven Approach

The app uses a **configuration-based approach** to define search fields and UI behavior. Instead of hardcoding form inputs, all field data (label, type, key, options) are defined in a config file like `searchConfig.ts`.

### Example Configuration:

```typescript
export const searchConfig = [
  { key: 'name', label: 'Customer Name', type: 'text' },
  { key: 'email', label: 'Email', type: 'text' },
  { key: 'status', label: 'Status', type: 'select', options: ['Active', 'Inactive'] },
];
```

The UI automatically renders these fields in the search form, and the same configuration is used to filter results.

---

## ➕ How to Add a New Search Field

You can add a new search field in **just one step**:

1. Open the configuration file (e.g., `src/config/searchConfig.ts`)
2. Add a new field object:

```typescript
{ key: 'city', label: 'City', type: 'text' }
```

The new field will automatically appear in the search form — **no component code changes needed**.

---

## ⚖️ Trade-offs & Design Decisions

| Decision | Reason |
|----------|--------|
| ✅ Used JSON Server | Quick setup for simulating backend data |
| ✅ Used TypeScript | Ensures type safety and maintainable code |
| ✅ Used configuration-driven design | Makes the UI scalable and easy to modify |
| ⚙️ Limited backend logic | Kept simple for demonstration purposes |
| ⚡ Used Vite for build | Faster development and hot reload support |

---

## ⏱️ Time Spent

**Total Time:** Approximately **7–8 hours**

- **Setup & Configuration:** 2 hours
- **UI Components & Styling:** 3 hours
- **Config-driven logic & Testing:** 3 hours

---

## 📂 Project Structure

```
src/
├── api/                # API logic for fetching data
├── components/         # UI components (Form, Table, Loading, ErrorBox)
├── config/             # Config files for fields and settings
├── assets/             # Static files
├── App.tsx             # Root component
└── main.tsx            # App entry point
```

---

## 🏁 Run Summary

```bash
npm run mock   # Start mock JSON server (backend)
npm run dev    # Start React frontend
```

Then visit 👉 **http://localhost:5173** in your browser.

---

## 👨‍💻 Author : Shubham Garad

****  
📧 garadshubham928@gmail.com 

🔗 https://wwwlinkedin.com/in/shubham-garad-7b3b6a243/

🔗 https://github.com/garadshubham928

---

⭐ **If you found this project useful, please give it a star on GitHub!**
