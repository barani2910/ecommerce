import {BrowserRouter as Router,Routes,Route} from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Products from "./pages/Products";
import AddProduct from "./pages/Addproduct";
import Navbar from "./components/Navbar"
function App()
{
  return(
    <Router>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Login/>}/>
        <Route path="/signup" element={<Signup/>}/>
        <Route path="/products" element={<Products/>}/>
        <Route path="/add-product" element={<AddProduct/>}/>
      </Routes>
    </Router>
  )
}

export default App;