import React from "react";

const EventsComponents = () => {
    // ********* заняття 2 модуль2


  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    console.log(event, "Click"); 
  };

    const handleChange = (event: React.ChangeEvent<HTMLInputElement> ) => {
      // event.target.value
    };
    const handleClickMe = (value: number) => {
      console.log("value", value);
      
    }
  
  return (
  <div>
    <button onClick={handleClick}>Click</button>
    
    <button onClick={() => {handleClickMe(100)}}>ClickMe</button>
    <input type="text" onChange={handleChange}/>

  </div>
  );
}



export default EventsComponents;