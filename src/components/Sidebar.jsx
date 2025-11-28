import React from "react";

const folders = ["Inbox", "Sent"];

export default function Sidebar({ currentFolder, setCurrentFolder, setSelectedMail, darkMode, toggleDarkMode, openCompose }) {
  return (
    <div className={`w-64 p-4 h-screen flex flex-col ${darkMode ? "bg-gray-900 text-white" : "bg-gray-100"}`}>
      <h1 className="text-2xl font-bold mb-6">Mod Mail</h1>

      <button
        className="bg-blue-500 text-white px-4 py-2 rounded mb-4 hover:bg-blue-600 transition"
        onClick={openCompose}
      >
        Compose
      </button>

      <button
        className="bg-gray-300 dark:bg-gray-700 text-black dark:text-white px-4 py-2 rounded mb-6 hover:bg-gray-400 dark:hover:bg-gray-600 transition"
        onClick={toggleDarkMode}
      >
        Toggle {darkMode ? "Light" : "Dark"} Mode
      </button>

      <h2 className="font-semibold mb-2">Folders</h2>
      <ul>
        {folders.map((folder) => (
          <li
            key={folder}
            className={`p-2 cursor-pointer rounded mb-1 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all ${
              currentFolder === folder ? (darkMode ? "bg-gray-700 font-bold" : "bg-gray-300 font-bold") : ""
            }`}
            onClick={() => setCurrentFolder(folder)}
          >
            {folder}
          </li>
        ))}
      </ul>
    </div>
  );
}
