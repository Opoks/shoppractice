
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'

import Header from './components/Header'
import { useEffect, useState, lazy, Suspense } from 'react'

import { Contexts } from './components/context'
import {BounceLoader, ClipLoader} from 'react-spinners'
import Detail from './pages/Detail'
function App() {
  const Home=lazy(()=>import('./pages/Home'))
const Cart=lazy(()=>import('./pages/Cart'))
 const[products,setProducts]=useState([])
 const[bag,setBag]=useState([])

 const[loading,setLoading]=useState(false)
 const[err, setErr]=useState('')

 async function fetchProducts(){
  setLoading(true)
  try {
    const response= await fetch('https://fakestoreapi.com/products')
    const data= await response.json()
    if(data){
      
      setProducts(data.map(obj => ({...obj,quantity:1,})))
      setLoading(false)
      setErr('')
    }
  } catch (error) {
    setErr(error)
    setLoading(false)
  }
 
 }

 useEffect(()=>{
  fetchProducts()
 },[])
  return (
    <>
   
      <BrowserRouter>
     
      <Contexts.Provider value={{products,loading,err,bag,setBag}}>
      <Header bag={bag}/>
    
      <Routes>
        
        <Route path='/' element={ <Suspense fallback={<ClipLoader color='' className='absolute top-90 left-90'/>}><Home/></Suspense>}/>
        <Route path='/cart' element={<Suspense fallback={<ClipLoader color='' className='absolute top-90 left-90'/>}><Cart/></Suspense>}/>
        <Route path='/detail/:id' element={<Suspense fallback={<ClipLoader color='' className='absolute top-90 left-90'/>}><Detail products={products}/></Suspense>}/>

      </Routes>
     
      </Contexts.Provider>
     
      </BrowserRouter>
      
    </>
  )
}

export default App
