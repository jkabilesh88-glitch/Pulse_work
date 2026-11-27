/*import Mobile from "./components/Mobile";
import Watches from "./components/Watches";*/
import {useState} from "react";
function App()
{
  let[students ,setStudent]=useState("Madhan");
  let[age,setAge]=useState("22");

  let name="Joshua";
  function Change(){
    setStudent("Jagadeep");
    setAge("40");
    name="Manoj";
    age=40;
    console.log(name);
  }
  return(
    <>
    <h1>{students}</h1>
   <h1>{name}</h1>
   <h1>{age}</h1>
   <button onClick={Change}>change Name</button>
   <button onclick={Change}>Change Age</button>
    </>
    
  );
}
export default App