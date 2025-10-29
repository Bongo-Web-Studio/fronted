import React from "react";

export default function MAINMENU() {
  return (
    <div>
      {" "}
      <div className="bg-white rounded-xl shadow-sm p-4 mb-4 border border-gray-100">
        <h4 className="text-xs font-semibold text-gray-500 mb-3">MAIN MENU</h4>
        <ul className="space-y-2">
          <li className="flex items-center gap-3 p-2 rounded-lg bg-[#F5F3FF]">
            <span className="w-8 h-8 rounded-md bg-white grid place-items-center text-indigo-600">
              🏠
            </span>
            <span className="font-medium text-sm">Home</span>
          </li>
          <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50">
            <span className="w-8 h-8 rounded-md bg-white grid place-items-center text-purple-600">
              👍
            </span>
            <span className="font-medium text-sm text-purple-600">For You</span>
          </li>
          <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50">
            <span className="w-8 h-8 rounded-md bg-white grid place-items-center">
              🔍
            </span>
            <span className="font-medium text-sm">Explore</span>
          </li>
          <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50">
            <span className="w-8 h-8 rounded-md bg-white grid place-items-center">
              💼
            </span>
            <span className="font-medium text-sm">Wallet</span>
          </li>
          <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50">
            <span className="w-8 h-8 rounded-md bg-white grid place-items-center">
              💸
            </span>
            <span className="font-medium text-sm">Earn</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
