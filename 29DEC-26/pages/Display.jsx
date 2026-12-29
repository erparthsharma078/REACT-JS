import axios from "axios";
import { useState, useEffect } from "react";
const Display=()=>{
  const [mydata, setMydata] = useState([]);
  const loadData = async()=>{
    const api="http://localhost:3000/employee";
    const response = await axios.get(api);
    console.log(response.data);
    setMydata(response.data)
  }
  useEffect(()=>{
    loadData();
  }, [])
  const ans= mydata.map((index)=>{
    return(
      <>
        <tr>
          <td>{index.name}</td>
          <td>{index.city}</td>
          <td>{index.salary}</td>
        </tr>
      </>
    )
  })
  return(
    <>
      <h1> Display Employee Data System</h1>
      <hr size="5" color="blue" />
      <table align="center" width="600" bgcolor="pink">
        <tr bgcolor="orange">
          <th> Name </th>
          <th> City </th>
          <th> Salary </th>
        </tr>
        {ans}
      </table>
    </>
  )
}
export default Display;