// import React, { useState } from 'react'
// import "./index.css"

// const Calculator = () => {

//   const [cal, setCal] = useState("");
//   const [result, setResult] = useState("");

//   const ButtonClick = (value) => {
    
//     setCal(cal + value);
//     console.log("cal", cal);
//   }

//   const Solve = () => {

//     try {
//       setCal(eval(cal));
//     }
//     catch (error) {
//       setCal("Invalid Input");
//     }

//   }

//   const DeleteAll = () => {
//     setCal("");
//   }

//   const Del = () => {
//     const deletee = cal.slice(0, -1);
//     setCal(deletee);
//   }

//   return (

//     <>
//       <h3 className='headingg'> Calculator </h3>
//       <div className='calculator-body'>
//         <div className='calculation'> <span> {cal || "0"} </span> </div>
//         {/* <div className='btn-part'>
//           <button className='btn-special' onClick={() => DeleteAll("")} > AC </button>
//           <button className='btn-special' onClick={() => Del("")}> DEL </button>
//           <button className='btn-special' onClick={() => Solve("=")} > = </button>
//           <button className='btn-special' onClick={() => ButtonClick("/")} > ÷ </button>
//           <button onClick={() => ButtonClick("1")} > 1 </button>
//           <button onClick={() => ButtonClick("2")} > 2 </button>
//           <button onClick={() => ButtonClick("3")} > 3 </button>
//           <button className='btn-special' onClick={() => ButtonClick("+")} > + </button>
//           <button onClick={() => ButtonClick("4")} > 4 </button>
//           <button onClick={() => ButtonClick("5")} > 5 </button>
//           <button onClick={() => ButtonClick("6")} > 6 </button>
//           <button className='btn-special' onClick={() => ButtonClick("-")} > - </button>
//           <button onClick={() => ButtonClick("7")} > 7 </button>
//           <button onClick={() => ButtonClick("8")} > 8 </button>
//           <button onClick={() => ButtonClick("9")} > 9 </button>
//           <button className='btn-special' onClick={() => ButtonClick("*")} > X </button>
//           <button onClick={() => ButtonClick("0")} > 0 </button>
//           <button style={{ fontWeight: "bold" }} onClick={() => ButtonClick(".")} > . </button>
//         </div> */}

        
//       </div>
//     </>

//   )
// }

// export default Calculator;


import React, { useState, useEffect } from "react";
import { evaluate } from "mathjs";
import "./index.css";

const Calculator = () => {
  const [display, setDisplay] = useState("0");
  const [expression, setExpression] = useState("");

  /* 🔊 iOS click sound */
  const clickSound = new Audio(
    "https://assets.mixkit.co/sfx/preview/mixkit-select-click-1109.mp3"
  );

  const haptic = () => {
    clickSound.currentTime = 0;
    clickSound.play();
  };

  const handleInput = (value) => {
    haptic();

    if (display === "0") {
      setDisplay(value);
      setExpression(value);
    } else {
      setDisplay(display + value);
      setExpression(expression + value);
    }
  };

  const calculate = () => {
    try {
      haptic();
      const result = evaluate(expression);
      setDisplay(result.toString());
      setExpression(result.toString());
    } catch {
      setDisplay("Error");
      setExpression("");
    }
  };

  const clear = () => {
    haptic();
    setDisplay("0");
    setExpression("");
  };

  const toggleSign = () => {
    haptic();
    const value = (-parseFloat(display)).toString();
    setDisplay(value);
    setExpression(value);
  };

  const percent = () => {
    haptic();
    const value = (parseFloat(display) / 100).toString();
    setDisplay(value);
    setExpression(value);
  };

  /* ⌨️ Keyboard Support */
  useEffect(() => {
    const handleKey = (e) => {
      if ("0123456789.+-*/".includes(e.key)) {
        handleInput(e.key === "*" ? "×" : e.key);
      }
      if (e.key === "Enter") calculate();
      if (e.key === "Backspace") {
        setDisplay(display.slice(0, -1) || "0");
        setExpression(expression.slice(0, -1));
      }
      if (e.key === "Escape") clear();
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [display, expression]);

  return (
    <>
    <div className="heading-wrapper">
  <h3 className="heading">Calculator</h3>
</div>

    <div className="calculator">
      <div className="screen">{display}</div>

      <div className="buttons">
        <button className="utility" onClick={clear}>AC</button>
        <button className="utility" onClick={toggleSign}>±</button>
        <button className="utility" onClick={percent}>%</button>
        <button className="operator" onClick={() => handleInput("/")}>÷</button>

        <button onClick={() => handleInput("7")}>7</button>
        <button onClick={() => handleInput("8")}>8</button>
        <button onClick={() => handleInput("9")}>9</button>
        <button className="operator" onClick={() => handleInput("*")}>×</button>

        <button onClick={() => handleInput("4")}>4</button>
        <button onClick={() => handleInput("5")}>5</button>
        <button onClick={() => handleInput("6")}>6</button>
        <button className="operator" onClick={() => handleInput("-")}>−</button>

        <button onClick={() => handleInput("1")}>1</button>
        <button onClick={() => handleInput("2")}>2</button>
        <button onClick={() => handleInput("3")}>3</button>
        <button className="operator" onClick={() => handleInput("+")}>+</button>

        <button className="zero" onClick={() => handleInput("0")}>0</button>
        <button onClick={() => handleInput(".")}>.</button>
        <button className="operator" onClick={calculate}>=</button>
      </div>
    </div>
    </>
  );
};

export default Calculator;
