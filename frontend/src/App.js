import './App.css';
import Navbar from './components/Navbar/Navbar';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Category from './pages/Category.jsx';
import Checkout from './pages/Checkout.jsx';
import Product from './pages/Product';
import Cart from './pages/Cart';
import LoginSignup from './pages/LoginSignup';
import Shop from './pages/Shop';
import Footer from './components/Footer/Footer';
import kitchen_banner from './components/Asset/kitchen_banner.jpg';
import skincare_banner from './components/Asset/skincare_banner.jpg';
import clothing_banner from './components/Asset/clothing_banner.jpg';
import SearchBar from './pages/SearchBar.jsx';
import Orders from './pages/Orders.jsx';

function App() {
  return (
    <div >
      <BrowserRouter>
      
        <Navbar/>
        <Routes>
          <Route path='/' element={<Shop/>}/>
          <Route path='/Home and Kitchen' element={<Category banner={kitchen_banner} category="Home and Kitchen"/>}/>
          <Route path='/Personal Care' element={<Category banner={skincare_banner}  category="Personal Care"/>}/>
          <Route path='/Fashion and Accessories' element={<Category banner={clothing_banner} category="Fashion and Accessories"/>}/>
          <Route path='/Recreation' element={<Category category="Recreation"/>}/>
          <Route path='/Office and Stationery' element={<Category category="Office and Stationery"/>}/>
          <Route path='/Cleaning and Laundry' element={<Category category="Cleaning and Laundry"/>}/>
          <Route path='/Gardening and Outdoor' element={<Category category="Gardening and Outdoor"/>}/>
         
          <Route path='/product' element={<Product/>}>
            <Route path=':productId' element={<Product/>}/>
          </Route>
          <Route path="/search" element={<SearchBar/>} />
          <Route path='/Cart' element={<Cart/>}/>
          <Route path='/login' element={<LoginSignup/>}/>
          <Route path="/checkout" element={<Checkout/>} />
          <Route path="/orders" element={<Orders/>} />
        </Routes>
        <Footer/>
      </BrowserRouter>
    </div>
  );
}

export default App;
