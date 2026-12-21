const App=()=>{
  const name=["raj", "sonu", "pintu", "madhur", "sanjay"];
  const ans= name.map((index)=>{
    return(
      <>
        <h1> Welcome To My Class : {index} </h1>
      </>
    )
  })
  return(
    <>
      <h1> Welcome To My App</h1>
      {ans}
    </>
  )
}
export default App;