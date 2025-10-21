import React from 'react'

const Calculator = () => {
  return (
    <>
    <div className="flex flex-col items-center justify-start min-h-screen bg-linear-to-br from-blue-500 via-purple-500 to-pink-400 py-10 px-3 ">
        <div className="bg-white/20 backdrop-blur-xl border border-white/30 p-8 md:p-10 rounded-3xl shadow-xl w-full max-w-[900px]">
        <h1 className='text-2xl text-center text-amber-800 text-shadow-lime-500 p-1.5 font-bold'>CALCULATOR</h1>
        <div className='border-2 border-solid rounded-2xl border-amber-100 p-2'>
          
            <section>
                <div className="w-full bg-emerald-200 border-2 rounded-lg p-4 mb-4 text-2xl h-25 flex flex-col justify-between">
                  <h1 className="text-left">123</h1>
                  <h3 className="text-right text-sm">123</h3>
                </div>


                <div className="w-full bg-transparent  rounded-lg p-4 mb-4 text-2xl h-100 flex flex-row items-start justify-between gap-4">
  
 
                              <div className="w-[60%] bg-transparent border-2 rounded-lg p-4 text-right text-2xl h-full flex flex-col justify-center">
                                <div className="grid grid-cols-3 gap-4">
                                  
                                  <button className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-lg">sin</button>
                                  <button className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-lg">cos</button>
                                  <button className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-lg">tan</button>
                                  
                                  
                                  <button className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-3 rounded-lg">1</button>
                                  <button className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-3 rounded-lg">2</button>
                                  <button className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-3 rounded-lg">3</button>

                                  <button className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-3 rounded-lg">4</button>
                                  <button className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-3 rounded-lg">5</button>
                                  <button className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-3 rounded-lg">6</button>

                                  <button className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-3 rounded-lg">7</button>
                                  <button className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-3 rounded-lg">8</button>
                                  <button className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-3 rounded-lg">9</button>

                                  <button className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-3 rounded-lg">0</button>
                                  <button className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-3 rounded-lg">.</button>
                                  <button className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-lg">=</button>
                                </div>
                              </div>

                              
                              <div className="w-[40%] bg-transparent border-2 rounded-lg p-4 text-2xl h-full flex flex-col items-center justify-center">
                                <div className="grid grid-cols-2 gap-4 w-full">
                                  
                                  <button className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 rounded-lg">BS</button>
                                  <button className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 rounded-lg">AC</button>
                                  
                                  
                                  <button className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-lg">+</button>
                                  <button className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-lg">-</button>
                                  <button className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-lg">*</button>
                                  <button className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-lg">/</button>
                                  
                                  
                                  <button className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-lg">%</button>
                                  <button className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-lg">^</button>
                                  <button className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-lg">√</button>
                                  <button className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-lg">log</button>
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