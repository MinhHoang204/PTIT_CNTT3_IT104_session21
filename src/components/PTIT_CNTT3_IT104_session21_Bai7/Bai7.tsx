import React from 'react'

export default function Bai7() {
  return (
    <div className="grid grid-cols-3 gap-4 w-full max-w-4xl mx-auto p-4">
      {Array.from({ length: 9 }, (_, i) => (
        <div
          key={i}
          className="bg-[rgb(217,70,239)] text-white font-bold text-center py-6 rounded-xl shadow-md"
        >
          {String(i + 1).padStart(2, "0")}
        </div>
      ))}
    </div>
  )
}
