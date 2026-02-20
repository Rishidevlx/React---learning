import Home from "./components/Home";
import Signup from './components/Signup';
import Products from './components/Products';
import Login from './components/Login';
import TodoApp from './components/TodoApp'

import {BrowserRouter as Router , Routes, Route, Link} from 'react-router-dom';
import Details from "./components/Details";
import List from "./components/List";
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'

function App(){
  let UserName = "Rishi";
  return (
    <div className="app">
      <Router>
        <Link to="/"> Home page</Link>
        <Link to="/Signup"> Signup page</Link>
        <Link to={`/Login/${UserName}`}> Login page</Link>
        {/* Template String use pandrom  */}
        <Link to="/TodoApp"> TodoApp page</Link>
        <Link to="/Products"> Shop page</Link>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Signup" element={<Signup />} />
          <Route path="/Products" element={<Products />}>
            <Route index element={<List />} />
            <Route path="List" element={<List />}/> 
            <Route path="Details" element={<Details />}/> 

          </Route>
          <Route path="/Login/:Uname" element={<Login />} />
          <Route path="/TodoApp" element={<TodoApp />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App