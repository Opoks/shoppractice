import React, { useContext, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Contexts } from '../components/context'

const Detail = ({products}) => {
  const[count,setCount]=useState(0)
  
  const{bag,setBag}=useContext(Contexts)
    function handleAdd(push) {
      
      if (bag.some(some=>some.id === id)){
        return
      }else{
       
       if( count !== 0){
        push.price= push.price * count
        }
       if(count!== 0){ 
        push.quantity= count

       }
         setBag(prev =>[...prev,push])
         
          console.log(bag)
        }
    }
  
   function handleRemove(item) {
     if(item.quantity > 1 && count > 1){
     item.price = item.price / count
     } 

     if(count === 0){
      item.price = item.price / item.quantity 
     }
       item.quantity= 1
         setBag(prev =>[...prev,item])
  setBag(prev=>prev.filter(select=>select.id !== item.id))
     setCount(0)
        console.log(bag)
    
    }
  function increase(){
    setCount(count + 1)
    dem.price * count
    dem.quantity + 1
  }

   function decrease(){
    if(count < 1)return
    setCount(count - 1)
    dem.price / count
    dem.quantity - 1
  }

  const {id}=useParams()
  console.log(products)
  let dem= products.find(rem => rem.id === Number(id))
  
  return (
    <div className=' pt-15 max-md:pb-15'>
     
         <main className=' grid grid-cols-2 h-[90vh] gap-4 px-3 py-2 max-md:grid-cols-1 max-md:h-fit'>
          
            <section className=' bg-amber-300 rounded-2xl flex justify-center items-center'>{dem && <img src={dem.image} className=' object-cover'/>}</section>
            <section className=' bg-amber-200 text-black rounded-2xl flex justify-center px-2 py-2 '>{dem && <div className=' text-center space-y-10'>
              <p className=' font-semibold text-lg '>{dem.title}</p>
              <p>{dem.description}</p>
              <p className=' text-left'><span className=' font-semibold'>Category:</span>  {dem.category}</p>
              <div className=' flex items-center h-6 space-x-2'>
                <p className=' font-semibold'>Quantity: </p>
                <button className=' bg-black px-3 py-1 rounded-sm h-full text-amber-50 font-bold text-2xl grid place-content-center pt-0 ' onClick={()=>decrease()}>-</button>
                <p>{count === 0? dem.quantity: count}</p>
                <button className=' bg-black px-3 py-2 rounded-sm h-full text-amber-50 font-bold text-lg grid place-content-center pt-0'  onClick={()=>increase()}>+</button>
              </div>
              <p className=' text-left'><span className=' font-semibold'>Price:</span> GHC {dem.price}</p>

               <button
        onClick={()=> bag.some((item) => item.id === dem.id) ? handleRemove(dem) : handleAdd(dem)
        }
        className=" truncate border-2 rounded-md mt-2 hover:scale-120 transition ease-in-out px-2 py-1 cursor-pointer font-bold bg-amber-200 text-emerald-900  "
      >
        {bag.some((item) => item.id === dem.id)? "Remove From cart": "Add To Cart"}
      </button>
              </div>}</section>
        </main>
     
      
    </div>
  )
}

export default Detail