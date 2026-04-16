# 🚀 Todo Signals App (Angular)

A modern Todo application built with **Angular**, showcasing the use of **Signals**, **RxJS**, and a clean architecture using the **Store pattern**.

---

## ✨ Features

* 🔐 Authentication (Login / Register)
* 🔒 Protected routes with Auth Guard
* ✅ Todo management (Add / Delete / Toggle)
* 🔍 Search with debounce (RxJS)
* 🎯 Filters (All / Active / Done)
* ⚡ Reactive state management with Angular Signals
* 💾 Persistent data using localStorage
* 🧪 Unit testing with Angular TestBed

---

## 🧠 Tech Stack

* Angular (latest)
* TypeScript
* RxJS
* Angular Signals
* SCSS

---

## 🏗️ Architecture

This project follows a clean and scalable architecture:

* **Store Pattern** for state management:

  * `AuthStore`
  * `TodoStore`
* **Separation of concerns**:

  * Components → UI only
  * Stores → Business logic & state
  * Services → External interactions
* **Reactive programming** using Signals and RxJS

---

## 📸 Screenshots

### Authentication & Dashboard

<p align="center">
  <img src="assets/screenshots/login.png" width="30%" />
  <img src="assets/screenshots/register.png" width="30%" />
  <img src="assets/screenshots/dashboard.png" width="30%" />
</p>

---

## ⚙️ Installation

```bash
npm install
ng serve
```

👉 App runs on:
http://localhost:4200

---

## 🧪 Run Tests

```bash
ng test
```

---

## 📦 Build

```bash
ng build
```

To preview the production build:

```bash
npx serve -s dist/todo-signals-app/browser
```

---

## 🚀 Key Learnings

This project demonstrates:

* Modern Angular development using **Signals**
* Efficient state management without heavy libraries
* Combining **RxJS + Signals**
* Writing clean, maintainable, and testable code
* Structuring scalable frontend applications

---

## 👩‍💻 Author

**Nabila SALHI**

---

## ⭐️ Support

If you like this project, feel free to ⭐️ the repository!
