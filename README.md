# 🎨 Theme Selector Dropdown (React + Tailwind)

A simple and interactive **theme selector dropdown** built using React and Tailwind CSS. Users can select from multiple predefined themes, and the background updates dynamically.

---

## 🚀 Features

* 🎯 Toggle dropdown menu
* 🎨 Select from multiple color themes (gradients + solid)
* ⚡ Dynamic background update
* 📦 Clean and minimal component structure
* 💡 Theme-aware button styling (handles light & dark cases)
* 🧠 Uses React Hooks (`useState`)

---

## 🛠️ Tech Stack

* **React (Functional Components)**
* **Tailwind CSS**
* **JavaScript (ES6+)**

---

## 📂 Project Structure

```
src/
 ├── App.jsx
 ├── index.css
 └── main.jsx
```

---

## 📸 Preview

* Dropdown centered on screen
* Button reflects selected theme
* Smooth toggle behavior

---

## ⚙️ Installation & Setup

1. Clone the repository:

```bash
git clone https://github.com/your-username/theme-selector.git
cd theme-selector
```

2. Install dependencies:

```bash
npm install
```

3. Start development server:

```bash
npm run dev
```

---

## 🧩 Core Logic

### 1. State Management

* `isOpen` → controls dropdown visibility
* `theme` → stores selected theme

### 2. Toggle Dropdown

```js
setIsOpen(prev => !prev);
```

### 3. Apply Theme Dynamically

```jsx
<div className={`h-screen ${theme}`}>
```

### 4. Handle Theme Selection

```js
const handleSelect = (value) => {
  setTheme(value);
  setIsOpen(false);
};
```

---

## 🎨 Available Themes

* Ocean Blue
* Sunset
* Forest
* Royal Purple
* Dark Mode
* Light Mode
* Fire
* Cool Gray

---

## 🧠 Key Learnings

* Conditional rendering in React
* Handling UI state with hooks
* Dynamic Tailwind class application
* Managing component-level styling vs global styling
* Fixing layout issues using `relative` and `absolute`

---

## ⚡ Future Improvements

* ✅ Close dropdown on outside click
* 🎯 Highlight selected option
* ✨ Add animations (fade/scale)
* 🔽 Add dropdown arrow icon
* ♻️ Convert into reusable component

---

## 📌 Notes

* Dropdown uses **absolute positioning** relative to the button container
* Theme styles are applied only to the root container for consistency
* Button styling adapts to ensure visibility across light/dark themes

---

## 👤 Author

**Iha Agrawal**

---

## ⭐ If you like this project

Give it a star ⭐ and feel free to fork it!
