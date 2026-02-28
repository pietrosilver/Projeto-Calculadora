import { useState } from 'react'


function App() {

  const [input, setInput] = useState("0");
  const [result, setVal] = useState("0");
  const [calculated, setCalc] = useState(false);
  const [previousResult, setPrevious] = useState("0");
  const operators = ["+", "-", "*", "/", "."];
  const charLimit = input.length > 15;

    console.log(`Calculating: ${input}`);
     
    const display = (value) => {
 
       
       if(calculated == true && operators.includes(value)) {
          setInput(() => previousResult + value);
          setCalc(false);
       }else if(calculated == true && !isNaN(value)) {
         setInput(() => "");
         setCalc(false);
       }

       if(value == "." && input == "0") {
         setInput((prev) => prev + value);
       }

       setInput((prev) => {

       const previousVal = prev.slice(-1);
       const lastOperator = operators.includes(value) && operators.includes(previousVal);
       const decimalOperator = value == ".";
       const lastNumber = prev.split(/[\+\-\*\/]/).pop();

         if(prev === "0" && input === "0") {
           return value;
          }if(lastOperator || prev == "Digit Limit") {
           return prev;
          }if(decimalOperator && lastNumber.includes(".")) {
            return prev;
            
          }else if(charLimit){
           return prev = "Digit Limit";
          }else{
            return prev + value;
            
          }
          
       });
         
       setVal((prev) => {
         if(charLimit || prev == "Digit Limit") {
          return value = "Digit Limit";
         }else{
          return value;
         }
       });

        

    }

    const clear = () => {
       setInput("0");
       setVal("0");
       setPrevious("0");
       setCalc(false);
       
    }

    const calc = (value) => {


       setVal(eval(input).toString());
       setInput((prev) => prev + value + eval(input.toString()));
       setPrevious((prev) => prev = eval(input).toString());
       setCalc(true);
       
       console.log(`Result = ${eval(input.toString())}`);
       console.log(`Previous Result = ${previousResult}`);
    }

    const backspace = () => {
       
      if(calculated == true) {
        setInput("0");
        setVal("0");
        setPrevious("0");
        setCalc(false);
      }

      setInput((prev) => {
         
          if(prev === "0" && input === "0") {
           return prev;
          }else if(prev.slice(0,-1) < "10") {
            setVal((prev) => {
               prev - prev;
               return prev = "0";
            });
            return prev = "0";
          }
            return prev.slice(0, -1);
          
       }); 
    }

  return (
    <>
      <main>
         <div className='calculator-container'>
            <div className="container-header">
              <p id="display">{input}</p>
               <p id="result">{result}</p>
            </div>
            <div className="btns">
              <div className="first-col">
                 <button onClick={clear} id='clear'>AC</button>
                 <button onClick={() => display("/")} id='divide'>/</button>
                 <button onClick={() => display("*")} id='multiply'>x</button>
                 </div>

                <div className="second-col">
                 <button onClick={() => display("-")} id='subtract'>-</button>
                 <button onClick={() => display("+")} id='add'>+</button>
                 <button onClick={backspace} id='backspace'>←</button>
                 <button onClick={() => display("9")} id='nine'>9</button>
                </div>

               <div className="third-col">
                <button onClick={() => display("8")} id='eight'>8</button>
                <button onClick={() => display("7")} id='seven'>7</button>
                <button onClick={() => display("6")} id='six'>6</button>
                <button onClick={() => display("5")} id='five'>5</button>
               </div>

                <div className="fourth-col">
                 <button onClick={() => display("4")} id='four'>4</button>
                 <button onClick={() => display("3")} id='three'>3</button>
                 <button onClick={() => display("2")} id='two'>2</button>
                 <button onClick={() => display("1")} id='one'>1</button>
                </div>

                <div className="fifth-col"> 
                <button onClick={() => display("0")} id='zero'>0</button>
                <button onClick={() => display(".")} id='decimal'>.</button>
                <button onClick={() => calc("=")} id='equals'>=</button>
               </div>
            </div>
         </div>
          <div className="author-area">
            <p className='p'>Programado por <a className='link' href="https://www.linkedin.com/in/miqueias-malavazi-lima-8067502b1/">Miquéias</a></p>
          </div>
      </main>
    </>
  )
}


export default App
