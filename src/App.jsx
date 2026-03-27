import { useState } from "react";

const themes = [
  { name: "Ocean Blue", value: "bg-gradient-to-r from-blue-500 to-cyan-500" },
  { name: "Sunset", value: "bg-gradient-to-r from-orange-400 to-pink-500" },
  { name: "Forest", value: "bg-gradient-to-r from-green-500 to-emerald-700" },
  { name: "Royal Purple", value: "bg-gradient-to-r from-purple-500 to-indigo-600" },
  { name: "Dark Mode", value: "bg-gray-900 text-white" },
  { name: "Light Mode", value: "bg-white text-black" },
  { name: "Fire", value: "bg-gradient-to-r from-red-500 to-yellow-500" },
  { name: "Cool Gray", value: "bg-gradient-to-r from-gray-400 to-gray-700" }
];

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState("bg-white");

  const handleOpen = () => {
    setIsOpen(prev => !prev);
  };

  const handleSelect = (value) => {
    setTheme(value);
    console.log(value);
    setIsOpen(false);
  };

  return (
    <div className={`h-screen flex items-center justify-center ${theme}`}>
      <div className="relative inline-block">
        <button
          onClick={handleOpen}
          className={`px-6 py-2 rounded-lg shadow-md font-medium cursor-pointer transition
          ${theme}
          ${theme.includes("white") ? "border border-black" : ""}
          ${theme.includes("gray-900") ? "border border-white" : ""}
          `}
        >
          Select Color
        </button>

        {isOpen && (
          <ul className="absolute left-0 mt-2 w-48 bg-white text-black shadow-lg rounded-lg p-2 z-10">
            {themes.map((t, index) => (
              <li key={index}>
                <button
                  onClick={() => handleSelect(t.value)}
                  className="block w-full text-left px-2 py-1 hover:bg-gray-200 rounded"
                >
                  {t.name}
                </button>
              </li>
            ))}
          </ul>
        )}

      </div>
    </div>
  );
}

export default App;