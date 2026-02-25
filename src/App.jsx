import { useEffect } from "react";
import { UserContext } from "./UserContext";
import Child1 from "./Child1";
import Child2 from "./Child2";

function App(){

return(
  <>
  <UserContext.Provider value={"vishal sharma"} >
     <Child1/>
     <Child2/>
  </UserContext.Provider>

  </>
)


}
export default App;