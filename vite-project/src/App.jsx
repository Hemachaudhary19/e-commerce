import React from 'react'
import {BrowserRouter,Route,Routes} from 'react-router-dom';
import Home from './Pages/Home';
import Productdetails from './Pages/Productdetails';
import Cartpage from './Pages/Cartpage';
import Navbar from './Components/Navbar';
import{store}from './App/Store'
import { Provider } from 'react-redux';



     function App() {
  return (
   <Provider store={store}>
      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/"element={<Home/>}/>
           <Route path="/Product/:id"element={<Productdetails/>}/>
              <Route path="/cart"element={<Cartpage/>}/>
        </Routes>
        </BrowserRouter>
        </Provider>
 );
  
}

export default App;