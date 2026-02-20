import "./App.css";
import Content from "./component/Content";
import CounterApp from "./component/CounterApp";
import Footer from "./component/Footer";
import Header from "./component/Header";

function App() {
  return (
    <div id="app">
      <Header />
      <Content />
      <CounterApp /> <br />
      
      <Footer />
    </div>
  );
}

export default App;
