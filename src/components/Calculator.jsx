import React, { useState } from "react";

const Calculator = () => {
  const [result, setResult] = useState("");
  const [expression, setExpression] = useState("");

  const handleBackspace = () => setExpression((prev) => prev.slice(0, -1));
  const handleClear = () => {
    setExpression("");
    setResult("");
  };

  const getExpression = (value) => {
    setExpression((prev) => prev + value);
  };

  const getEvaluate = () => {
    try {
      let exp = expression
        .replace(/√\(/g, "Math.sqrt(")
        .replace(/sin\(/g, "Math.sin(")
        .replace(/cos\(/g, "Math.cos(")
        .replace(/tan\(/g, "Math.tan(")
        .replace(/log\(/g, "Math.log10(")
        .replace(/\^/g, "**");

      const resultValue = eval(exp).toString();
      setResult(resultValue);
      setExpression(resultValue);
    } catch (e) {
      setResult("Error");
    }
  };

  return (
    // Total screen
    <div className="flex flex-col items-center justify-start min-h-screen bg-linear-to-br from-blue-500 via-purple-500 to-pink-400 py-6 px-3">
    {/* total calculator card */}
      <div className="bg-white/25 backdrop-blur-xl border border-white/40 p-5 rounded-3xl shadow-2xl w-full max-w-[900px] mt-7">
        {/* Calculator Headline */}
        <h1 className="text-2xl sm:text-3xl text-center text-amber-800 font-bold mb-4">
          CALCULATOR
        </h1>

        {/*  Calc Display */}
        <div className="border-2 border-solid rounded-2xl border-amber-100 p-4 mb-4 bg-emerald-200 shadow-inner min-h-[70px]">
          <h1 className="text-left text-lg sm:text-xl font-medium break-all">{expression}</h1>
          <h3 className="text-right text-sm sm:text-base text-gray-700 font-semibold">{result}</h3>
        </div>

        {/* Note & Parentheses Row */}
        <div className="flex items-center justify-between mb-4">
          <h5 className="text-xs sm:text-sm font-semibold text-gray-800">
            Note: Use ( ) for grouping
          </h5>
          <div className="flex gap-3">
            <button
              className="bg-amber-400 hover:bg-amber-600 text-black font-bold py-2 px-4 rounded-lg"
              onClick={() => getExpression("(")}
            >
              (
            </button>
            <button
              className="bg-amber-400 hover:bg-amber-600 text-black font-bold py-2 px-4 rounded-lg"
              onClick={() => getExpression(")")}
            >
              )
            </button>
          </div>
        </div>

        {/* Op butttons cols set 2 */}
        <div className="grid grid-cols-2 gap-4">
          {/* Left Column */}
          <div className="bg-transparent border-2 rounded-lg p-4 flex flex-col justify-center">
            <div className="grid grid-cols-3 gap-3">
              {/* Function Buttons */}
              <button onClick={() => getExpression("sin(")} className="bg-orange-200 hover:bg-amber-600 text-black font-bold py-2 rounded-xl shadow">sin</button>
              <button onClick={() => getExpression("cos(")} className="bg-orange-200 hover:bg-amber-600 text-black font-bold py-2 rounded-xl shadow">cos</button>
              <button onClick={() => getExpression("tan(")} className="bg-orange-200 hover:bg-amber-600 text-black font-bold py-2 rounded-xl shadow">tan</button>

              {/* Number Buttons and eval button */}
              <button onClick={() => getExpression("1")} className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-2 rounded-xl shadow">1</button>
              <button onClick={() => getExpression("2")} className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-2 rounded-xl shadow">2</button>
              <button onClick={() => getExpression("3")} className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-2 rounded-xl shadow">3</button>

              <button onClick={() => getExpression("4")} className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-2 rounded-xl shadow">4</button>
              <button onClick={() => getExpression("5")} className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-2 rounded-xl shadow">5</button>
              <button onClick={() => getExpression("6")} className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-2 rounded-xl shadow">6</button>

              <button onClick={() => getExpression("7")} className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-2 rounded-xl shadow">7</button>
              <button onClick={() => getExpression("8")} className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-2 rounded-xl shadow">8</button>
              <button onClick={() => getExpression("9")} className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-2 rounded-xl shadow">9</button>

              <button onClick={() => getExpression("0")} className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-2 rounded-xl shadow">0</button>
              <button onClick={() => getExpression(".")} className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-2 rounded-xl shadow">.</button>
              <button onClick={getEvaluate} className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2 rounded-xl shadow">=</button>
            </div>
          </div>

          {/* Right Column with 2 each  */}
          <div className="bg-transparent border-2 rounded-lg p-4 flex flex-col justify-center">
            <div className="grid grid-cols-2 gap-3">
              <button onClick={handleBackspace} className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 rounded-xl shadow">⌫</button>
              <button onClick={handleClear} className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 rounded-xl shadow">AC</button>

              <button onClick={() => getExpression("+")} className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2 rounded-xl shadow">+</button>
              <button onClick={() => getExpression("-")} className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2 rounded-xl shadow">-</button>
              <button onClick={() => getExpression("*")} className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2 rounded-xl shadow">*</button>
              <button onClick={() => getExpression("/")} className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2 rounded-xl shadow">/</button>
              <button onClick={() => getExpression("%")} className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2 rounded-xl shadow">%</button>
              <button onClick={() => getExpression("^")} className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2 rounded-xl shadow">^</button>
              <button onClick={() => getExpression("√(")} className="bg-orange-200 hover:bg-amber-600 text-black font-bold py-2 rounded-xl shadow">√</button>
              <button onClick={() => getExpression("log(")} className="bg-orange-200 hover:bg-amber-600 text-black font-bold py-2 rounded-xl shadow">log</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calculator;
