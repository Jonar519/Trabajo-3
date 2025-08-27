"use client";

import { useState } from "react";

export default function AppearanceForm() {
  const [theme, setTheme] = useState("light");

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white rounded-lg shadow p-6 w-[400px]">
        <h2 className="text-lg font-bold">Appearance</h2>
        <p className="text-gray-500 text-sm">
          Set or customize your preferences for the system
        </p>

        {/* Language */}
        <div className="mt-4">
          <label className="block text-sm font-medium">Language</label>
          <select className="w-full border rounded px-2 py-1 mt-1">
            <option>English</option>
            <option>Español</option>
          </select>
        </div>

        {/* Theme con previews */}
        <div className="mt-4">
          <label className="block text-sm font-medium mb-1">Interface theme</label>
          <div className="flex gap-3">
            {/* Auto */}
            <button
              className={`flex-1 border rounded-lg p-2 ${
                theme === "auto" ? "border-purple-500" : "border-gray-300"
              }`}
              onClick={() => setTheme("auto")}
            >
              <div className="w-full h-16 bg-gradient-to-r from-gray-200 to-purple-200 rounded mb-1"></div>
              <span className="block text-sm">Auto</span>
            </button>

            {/* Light */}
            <button
              className={`flex-1 border rounded-lg p-2 ${
                theme === "light" ? "border-purple-500" : "border-gray-300"
              }`}
              onClick={() => setTheme("light")}
            >
              <div className="w-full h-16 bg-gray-100 rounded mb-1"></div>
              <span className="block text-sm">Light</span>
            </button>

            {/* Dark */}
            <button
              className={`flex-1 border rounded-lg p-2 ${
                theme === "dark" ? "border-purple-500" : "border-gray-300"
              }`}
              onClick={() => setTheme("dark")}
            >
              <div className="w-full h-16 bg-gray-800 rounded mb-1"></div>
              <span className="block text-sm text-gray-700">Dark</span>
            </button>
          </div>
        </div>

        {/* Accent color */}
        <div className="mt-4">
          <label className="block text-sm font-medium mb-1">Accent color</label>
          <div className="flex gap-2">
            <button className="w-6 h-6 rounded-full bg-red-500"></button>
            <button className="w-6 h-6 rounded-full bg-green-500"></button>
            <button className="w-6 h-6 rounded-full bg-yellow-400"></button>
            <button className="w-6 h-6 rounded-full bg-blue-500"></button>
            <button className="w-6 h-6 rounded-full bg-purple-500"></button>
            <button className="w-6 h-6 rounded-full bg-pink-500"></button>
          </div>
        </div>

        {/* Switches simples */}
        <div className="mt-4 space-y-2">
          <div className="flex justify-between items-center">
            <span>Reduce motion</span>
            <input type="checkbox" className="w-4 h-4" />
          </div>
          <div className="flex justify-between items-center">
            <span>Auto play</span>
            <input type="checkbox" className="w-4 h-4" />
          </div>
          <div className="flex justify-between items-center">
            <span>High quality photo</span>
            <input type="checkbox" className="w-4 h-4" />
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-6 flex justify-between">
          <button className="text-gray-500 text-sm">Reset to default</button>
          <div className="flex gap-2">
            <button className="px-3 py-1 border rounded">Cancel</button>
            <button className="px-3 py-1 bg-purple-600 text-white rounded">
              Save Preferences
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
