import Apistor from "./component/Api/Apistor"
import Login from "./component/Login/Login";
import Byproduct from "./component/Productfile/Byproduct";
import Enquary from "./component/Productfile/Enquary";
import Allproduct from "./component/Productfile/Navbar";
import Quarydata from "./component/Productfile/Quarydata";
import ShopCart from "./component/Productfile/ShopCart";
import Reg from "./Reg/Reg";
import { BrowserRouter, Route, Routes,} from "react-router-dom";
import Bagapi from "./component/Api/Bagapi";
import Registation from "./component/Productfile/Registation";
import Address from "./component/Productfile/Address";
import Customise from "./component/Productfile/Customies";
import Footer from "./component/Productfile/Footer";
// import Nav from "./component/Productfile/Nav";
function Server() {
  return (  
    <>

    <BrowserRouter>
    {/* <Nav/> */}
    <Routes>
    <Route path="/login" element={<Login/>}/>
    <Route path="/reg" element={<Reg/>}/>
    <Route path="/allproduct" element={<Allproduct/>}/>
    {/* <Route path="/" element={<Registation/>}/> */}
    <Route path="/product/:id" element={<Enquary/>}/>
    <Route path="/quarydata" element={<Quarydata/>}/>
    <Route path="/shopcard" element={<ShopCart/>}/>
    <Route path="/byproduct" element={<Byproduct/>}/>
    <Route path="/address" element={<Address/>}/>
    <Route path="/api" element={ <Apistor/>}/>
    <Route path="/bagapi" element={<Bagapi/>}/>
    <Route path="/customise" element={<Customise/>}/>
    </Routes> 
   <Footer/>
    </BrowserRouter>
    
  
    </>
  );
}

export default Server;



