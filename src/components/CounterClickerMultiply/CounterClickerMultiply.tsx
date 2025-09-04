
const CounterClickerMultiply = () => {
    return (
        <div>CounterClickerMulti</div>
    )
}
export default CounterClickerMultiply;
import { useState } from "react";
import CounterClicker from "./CounterClicker/counterClicker";


type counterValuesState = {
  counter1: number
   counter2: number
    counter3: number
}

const CounterClickerMultiply= () => {
 
 const [counterValues, setCounterValues] = useState({
  counter1:0,
  counter2:0,
  counter3:0,
  
 })
     const handlerIncrement = (key: keyof counterValuesState) => {
      setCounterValues({
        ...counterValues,
        [key]: counterValues[key ] +1,
      });
    };
    // setCounter(counter+1)
    //  };
   
    const finalCounterValue = 
    counterValues.counter1 +
    counterValues.counter2 +
    counterValues.counter3;

 
  return (
     <>
 <h2>Counter: {finalCounterValue}</h2>
<CounterClicker value={counterValues.counter1}
 onHandleIncrement={() => handlerIncrement("counter1")} />
<CounterClicker value={counterValues.counter2}
  onHandleIncrement={() => handlerIncrement("counter2")}/>
<CounterClicker value={counterValues.counter3} 
onHandleIncrement={() => handlerIncrement("counter3")}/>

  </>
  );
};
export default CounterClickerMultiply;