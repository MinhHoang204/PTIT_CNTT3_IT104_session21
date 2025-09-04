import React from 'react'

export default function Bai5() {
  return (
    <div className="p-6 bg-sky-100 rounded-lg">
      <div className="relative bg-sky-200 p-6">
        <p className="text-sky-800 font-medium">Relative parent</p>
        <div className="absolute bottom-2 left-2 bg-sky-500 text-white font-bold px-4 py-2 rounded-md">
          Absolute child
        </div>
      </div>
    </div>
  )
}
