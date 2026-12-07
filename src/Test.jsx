import React from "react";

const Test = () => {
  const name = "Mubaraq"

  const handleClick = () => {
    alert(Date())
  } 
  return (
    <div>
      <h1>Hello, {name}</h1>
      <button onClick={handleClick}>Get date and time</button>
    </div>
  )
}

export default Test;