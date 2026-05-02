import { useState } from "react";
import './index.css'

function App() {

  const [count, setCount] = useState(0)
  const [number, setNumber] = useState(null)
  
  
  const increment = () => setCount(count + 1)
  const decrement = () => {
    if (count > 0) setCount(count - 1)
  };
  const reset = () => setCount(0)

  
  const generateNumber = () => {
    const random = Math.floor(Math.random() * 100) + 1
    setNumber(random);
  };

  return (
    <div className="  md:flex-row min-h-screen bg-emerald-300 flex flex-col items-center justify-center gap-10">

      
      <div className="bg-white shadow-lg rounded-2xl p-6 w-80 text-center">
        <h1 className="text-2xl font-bold mb-4">Counter App</h1>

        <h2 className="text-4xl font-semibold mb-4">{count}</h2>

        <div className="flex justify-center gap-3">
          <button onClick={increment} className="bg-cyan-500 text-white px-4 py-2 rounded-lg hover:bg-black">INC</button>

          <button onClick={decrement} className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-black">DEC</button>

          <button onClick={reset} className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-black">Reset</button>
        </div>

        {count === 0 && (<p className="text-red-500 mt-3">Minimum limit reached</p>)}
      </div>

      
      <div className="bg-white shadow-lg rounded-2xl p-6 w-80 text-center">
        <h1 className="text-2xl font-bold mb-4">Random Number Generator</h1>

        <button
          onClick={generateNumber}
          className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-black">Generate</button>

        <div className="mt-4">
          {number === null ? (
            <p className="text-gray-500">No number generated yet</p>
          ) : (
            <h2 className="text-3xl font-semibold">{number}</h2>
          )}
        </div>
      </div>

    </div>
  );
}

export default App;