import React from 'react'

export default function Bai8() {
     const items = [1, 2, 3];
  return (
     <div className="space-y-6 p-4">
      <div className="flex justify-start border rounded-lg p-2">
        {items.map((i:any) => (
          <div key={i} className="w-12 h-12 bg-blue-500 text-white font-bold flex items-center justify-center rounded-md mx-1">
            0{i}
          </div>
        ))}
      </div>

      <div className="flex justify-end border rounded-lg p-2">
        {items.map((i:any) => (
          <div key={i} className="w-12 h-12 bg-blue-500 text-white font-bold flex items-center justify-center rounded-md mx-1">
            0{i}
          </div>
        ))}
      </div>

      <div className="flex justify-center border rounded-lg p-2">
        {items.map((i:any) => (
          <div key={i} className="w-12 h-12 bg-blue-500 text-white font-bold flex items-center justify-center rounded-md mx-1">
            0{i}
          </div>
        ))}
      </div>

      <div className="flex justify-between border rounded-lg p-2">
        {items.map((i:any) => (
          <div key={i} className="w-12 h-12 bg-blue-500 text-white font-bold flex items-center justify-center rounded-md">
            0{i}
          </div>
        ))}
      </div>

      <div className="flex justify-around border rounded-lg p-2">
        {items.map((i:any) => (
          <div key={i} className="w-12 h-12 bg-blue-500 text-white font-bold flex items-center justify-center rounded-md">
            0{i}
          </div>
        ))}
      </div>

      <div className="flex justify-evenly border rounded-lg p-2">
        {items.map((i:any) => (
          <div key={i} className="w-12 h-12 bg-blue-500 text-white font-bold flex items-center justify-center rounded-md">
            0{i}
          </div>
        ))}
      </div>
    </div>
  )
}
