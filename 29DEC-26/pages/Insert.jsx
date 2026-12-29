import { useState } from "react";
import axios from "axios";
const Insert=()=>{
  const [input, setInput] = useState({});
  const handleInput=(e)=>{
    const name=e.target.name;
    const value = e.target.value;
    setInput(values=>({...values, [name]:value}))
    console.log(input);
  }
  const handleSubmit=async()=>{
    const api="http://localhost:3000/employee";
    const response = await axios.post(api, input);
    alert("Employee Data Save!!!")
  }

  return(
    <>
      <h1>Insert Employee Data System</h1>
      Enter Name : <input type="text" name="name" onChange={handleInput} />
      <br />
      Enter City : <input type="text" name="city" onChange={handleInput}/>
      <br />
      Enter Salary : <input type="text" name="salary" onChange={handleInput} />
      <br />
      <button onClick={handleSubmit}>Save!!!</button>
    </>
  )
}
export default Insert;