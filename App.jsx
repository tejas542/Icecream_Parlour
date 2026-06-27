import './App.css'
import Header from './Components/Header'
import Footer from './Components/Footer'
import Home from './Pages/Home'
import Products from './Components/Products'
import Navbar from './Components/Navbar'
import Locator from './Pages/Locator'
import Offer from './Pages/Offer'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

function App() {
  const products = [
    {
      id: 1,
      name: 'Vanilla Delight',
      price: 99,
      image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb'
    },
    {
      id: 2,
      name: 'Chocolate Heaven',
      price: 129,
      image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371'
    },
    {
      id: 3,
      name: 'Strawberry Blast',
      price: 119,
      image: 'https://images.unsplash.com/photo-1488900128323-21503983a07e'
    },
    {
      id: 4,
      name: 'Mango Magic',
      price: 139,
      image: 'https://images.unsplash.com/photo-1629385701021-fcd568a743f6'
    },
    {
      id: 5,
      name: 'Butterscotch Crunch',
      price: 149,
      image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b'
    },
    {
      id: 6,
      name: 'Cookies & Cream',
      price: 159,
      image: 'https://images.unsplash.com/photo-1514849302-984523450cf4'
    },
    {
      id: 7,
      name: 'Mint Choco Chip',
      price: 169,
      image: 'https://images.unsplash.com/photo-1560008581-09826d1de69e'
    },
    {
      id: 8,
      name: 'Blueberry Swirl',
      price: 179,
      image: 'https://images.unsplash.com/photo-1580910051074-3eb694886505'
    },
    {
      id: 9,
      name: 'Pistachio Premium',
      price: 189,
      image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc'
    },
    {
      id: 10,
      name: 'Caramel Dream',
      price: 199,
      image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f'
    }
  ]

  return (
    <BrowserRouter>
      <Header />
      <Navbar />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/products' element={<Products products={products} />} />
        <Route path='/offers' element={<Offer />} />
        <Route path='/locator' element={<Locator />} />
        <Route path='*' element={<Navigate to='/' replace />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  )
}

export default App
