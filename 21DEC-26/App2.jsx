import { useState } from "react";
const App = () => {
  const [input, setInput] = useState({}) // input={} //  input={rollno:121, name:"raj", city:"indore", fees:34500}
  const handleInput = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setInput(values => ({ ...values, [name]: value }))
    console.log(input)
  }
  return (
    <>
      <h1>Application Form</h1>
      Enter rollno :<input type="text" name="rollno" onChange={handleInput} />
      <br />
      Enter name :<input type="text" name="name" onChange={handleInput} />
      <br />
      Enter city :<input type="text" name="city" onChange={handleInput} />
      <br />
      Enter fees :<input type="text" name="fees" onChange={handleInput} />
      <br />
      <button>Save!!!</button>
    </>
  )
}

export default App;