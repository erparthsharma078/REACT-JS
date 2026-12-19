import { useState, useEffect } from "react";
import axios from "axios";
const App = () => {
  const [mydata, setMydata] = useState([]);
  const laodData = async () => {
    const response = await axios.get("https://jsonplaceholder.typicode.com/posts");
    // console.log(response.data);
    setMydata(response.data)
  }
  useEffect(() => {
    laodData()
  }, [])
  const ans = mydata.map((index) => {
    return (
      <>
        <tr>
          <td>{index.userId}</td>
          <td>{index.id}</td>
          <td>{index.title}</td>
          <td>{index.body}</td>
        </tr>
      </>
    )
  })
  return (
    <>
      <h1>Welcome To My App</h1>
      <hr size="4" color="red" />
      <table align="center" width="900" bgcolor="pink">
        <tr bgcolor="orange">
          <th>User ID</th>
          <th>ID </th>
          <th> Title</th>
          <th>Body</th>
        </tr>
        {ans}
      </table>
    </>
  )
}
export default App;