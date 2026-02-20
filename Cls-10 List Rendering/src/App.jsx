import { useState } from "react";
import "./App.css";
import Content from "./component/Content";
import Footer from "./component/Footer";
import Header from "./component/Header";
import { createContext } from "react";

export let UserContext = createContext(); //oru context ah create pani variable la store pandrom
function App() {
  let [user, setuser] = useState({
    Uname: "Rishi",
    Age: 19,
    email: "rishiaravindhaoff@gmail.com",
  }); // useState

  return (
    <UserContext.Provider value={{ user }}>
      {/* provide panitom , like send pana ready ah irukurah mathiri  */}

      <div id="app">
        <Header />
        <Content />
        <Footer />
      </div>
    </UserContext.Provider>
  );
}

export default App;
