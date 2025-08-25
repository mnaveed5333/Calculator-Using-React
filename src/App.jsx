import React from "react";
import { useState } from "react";
 export default function Calculate(){
  let [input,setinput]=useState('');

  const handleclick=(value)=>{
    setinput(input+value);
  }
  const Reset=()=>{
    setinput('');
  }
  const Backspace=()=>{
    setinput(input.slice(0,-1));
  }
  const Calculatevalue=()=>{
    try{
      setinput(eval(input).toString());
    }
    catch(error)
    {
      setinput(error);
    }
  }
  return(
    <div className='container'> 
         <input type="text" value={input} required placeholder="Enter Values"/>
         <button id='Reset' onClick={Reset}>AC</button>
         <button  id='Backspace' onClick={Backspace}>DEL</button>
         <button onClick={()=>handleclick('7')}>7</button>
         <button onClick={()=>handleclick('8')}>8</button>
         <button onClick={()=>handleclick('9')}>9</button>
         <button onClick={()=>handleclick('/')}>/</button>
         <button onClick={()=>handleclick('4')}>4</button>
         <button onClick={()=>handleclick('5')}>5</button>
         <button onClick={()=>handleclick('6')}>6</button>
         <button onClick={()=>handleclick('*')}>*</button>
         <button onClick={()=>handleclick('1')}>1</button>
         <button onClick={()=>handleclick('2')}>2</button>
         <button onClick={()=>handleclick('3')}>3</button>
         <button onClick={()=>handleclick('-')}>-</button>
         <button onClick={()=>handleclick('0')}>0</button>
         <button onClick={()=>handleclick('.')}>.</button>
         <button onClick={Calculatevalue}>=</button>
         <button onClick={()=>handleclick('+')}>+</button>

    </div>
  )
}