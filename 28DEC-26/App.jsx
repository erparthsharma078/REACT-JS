import { useState } from "react";
import axios from "axios";

function App() {
  const [input, setInput] = useState({})

  const handleInput=(e)=>{
    const name = e.target.name ;
    const value = e.target.value;
    setInput(values=>({...values, [name]:value}))
    console.log(input)
  }

  const handleSubmit=async()=>{
    const api="http://localhost:3000/students";
    const response= await axios.post(api , input);
    alert("Data Succesfully Save!!!")
  }

  return(
    <>
      <h1> application form</h1>
      Enter Rollno : <input type="text" name="rollno" onChange={handleInput} />
      <br/>
      Enter Name : <input type="text" name="name" onChange={handleInput}/>
      <br/>
      Enter City : <input type="text" name="city" onChange={handleInput} />
      <br/>
      Enter Fees : <input type="text" name="fees" onChange={handleInput}/>
      <br/>
      <button onClick={handleSubmit}>Save!!!</button>
    </>
  );
}

export default App;