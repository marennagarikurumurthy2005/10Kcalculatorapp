import React, { useState } from 'react'


const Calculator = () => {

    const [result,setResult]=useState("")
    const [expression,setExpression]=useState("")

    const handleBackspace=()=>setExpression(prev=>prev.slice(0,-1));
    const handleClear=()=>{
      setExpression("");
      setResult("");
    }

    const getExpression=(value)=>{

        setExpression(prev=>prev+value);
        console.log(value)
    }


    const getEvaluate = () => {
  try {
    let exp = expression
      .replace(/√\(/g, "Math.sqrt(")
      .replace(/sin\(/g, "Math.sin(")
      .replace(/cos\(/g, "Math.cos(")
      .replace(/tan\(/g, "Math.tan(")
      .replace(/log\(/g, "Math.log10(") // base 10 log
      .replace(/\^/g, "**");

    
    console.log(exp)
    
    const resultValue = eval(exp).toString();
    setResult(resultValue);
    setExpression(resultValue);
  } catch (e) {
    setResult("Error");
  }
};



    



  return (
    <>
    <div className="flex flex-col items-center justify-start min-h-screen bg-linear-to-br from-blue-500 via-purple-500 to-pink-400 py-10 px-3 ">
        <div className="bg-white/20 backdrop-blur-xl border border-white/30 p-8 md:p-10 rounded-3xl shadow-xl w-full max-w-[900px]">
        <h1 className='text-2xl text-center text-amber-800 text-shadow-lime-500 p-1.5 font-bold'>CALCULATOR</h1>
        <div className='border-2 border-solid rounded-2xl border-amber-100 p-2'>
          
            <section>
                <div className="w-80% bg-emerald-200 border-2 rounded-lg p-4 mb-4 text-2xl h-25 flex flex-col justify-between ">
                  <h1 className="text-left">{expression}</h1>
                  <h3 className="text-right text-sm">{result}</h3>
                </div>

                
               
                  <div className="flex items-center gap-4 w-full">
  
  <div className="w-2/3 bg-transparent rounded-lg px-4 py-3">
    <h5 className="text-sm font-semibold text-gray-800">
      Note: Use (  ) for<button className='bg-orange-200 hover:bg-amber-600 text-transparent font-bold w-5 rounded-2xl ml-1 mr-1'>.</button>operations</h5>
  </div>

  
  <div className="w-1/3 grid grid-cols-2 gap-4 mr-4">
    <button
      className="bg-amber-400 hover:bg-amber-700 text-black font-bold py-3 rounded-lg "
      onClick={() => getExpression("(")}
    >
      (
    </button>
    <button
      className="bg-amber-400 hover:bg-amber-700 text-black font-bold py-3 rounded-lg"
      onClick={() => getExpression(")")}
    >
      )
    </button>
  </div>
</div>
                


                
                  <div className="w-full bg-transparent  rounded-lg p-4 mb-4 text-2xl h-100 flex flex-row items-start justify-between gap-4">
  
 
                              <div className="w-[60%] bg-transparent border-2 rounded-lg p-4 text-right text-2xl h-full flex flex-col justify-center">
                                <div className="grid grid-cols-3 gap-4">
                                  
                                  <button onClick={()=>getExpression("sin")} className="bg-orange-200 hover:bg-amber-600 text-black font-bold py-3 rounded-lg">sin</button>
                                  <button onClick={()=>getExpression("cos")} className="bg-orange-200 hover:bg-amber-600 text-black font-bold py-3 rounded-lg">cos</button>
                                  <button onClick={()=>getExpression("tan")} className="bg-orange-200 hover:bg-amber-600 text-black  font-bold py-3 rounded-lg">tan</button>
                                  
                                  
                                  <button className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-3 rounded-lg" onClick={()=>getExpression("1")}>1</button>
                                  <button className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-3 rounded-lg" onClick={()=>getExpression("2")}>2</button>
                                  <button className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-3 rounded-lg" onClick={()=>getExpression("3")}>3</button>

                                  <button className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-3 rounded-lg" onClick={()=>getExpression("4")}>4</button>
                                  <button className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-3 rounded-lg" onClick={()=>getExpression("5")}>5</button>
                                  <button className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-3 rounded-lg"onClick={()=>getExpression("6")}>6</button>

                                  <button className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-3 rounded-lg"onClick={()=>getExpression("7")}>7</button>
                                  <button className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-3 rounded-lg" onClick={()=>getExpression("8")}>8</button>
                                  <button className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-3 rounded-lg" onClick={()=>getExpression("9")}>9</button>

                                  <button className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-3 rounded-lg"onClick={()=>getExpression("0")}>0</button>
                                  <button className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-3 rounded-lg"onClick={()=>getExpression(".")}>.</button>
                                  <button className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-lg"onClick={()=>getEvaluate()}>=</button>
                                </div>
                              </div>

                              
                              <div className="w-[40%] bg-transparent border-2 rounded-lg p-4 text-2xl h-full flex flex-col items-center justify-center">
                                <div className="grid grid-cols-2 gap-4 w-full">
                                  
                                  <button className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 rounded-lg"onClick={()=>handleBackspace()}>BS</button>
                                  <button className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 rounded-lg"onClick={()=>handleClear()}>AC</button>
                                  
                                  
                                  <button className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-lg"onClick={()=>getExpression("+")}>+</button>
                                  <button className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-lg"onClick={()=>getExpression("-")}>-</button>
                                  <button className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-lg"onClick={()=>getExpression("*")}>x</button>
                                  <button className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-lg"onClick={()=>getExpression("/")}>/</button>
                                  
                                  
                                  <button className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-lg"onClick={()=>getExpression("%")}>%</button>
                                  <button className="bg-orange-200 hover:bg-amber-600 text-black font-bold py-3 rounded-lg"onClick={()=>getExpression("^")}>^</button>
                                  <button className="bg-orange-200 hover:bg-amber-600 text-black font-bol py-3 rounded-lg"onClick={()=>getExpression("√")}>√</button>
                                  <button className="bg-orange-200 hover:bg-amber-600 text-black font-bold py-3 rounded-lg"onClick={()=>getExpression("log")}>log</button>
                                </div>
                              </div>

                            </div>
               





            </section>
          



        
        
        </div>  
        </div>
    </div>
    
    </>
  )
}

export default Calculator