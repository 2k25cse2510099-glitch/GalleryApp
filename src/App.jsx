import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from './components/Card'

const App = () => {
  const [UserData,setUserData]=useState([])
  const [Index,setIndex]=useState(1)

  const getData=async()=>{
      const response=await axios.get(`https://picsum.photos/v2/list?page=${Index}&limit=14`)
      setUserData(response.data);
      console.log(response.data)

  }

  useEffect(function(){
     getData()
  },[Index])

  let printuserdata=<h3 className='text-gray-400 text-xs'>No user available</h3>
  if(UserData.length>0){
    printuserdata=UserData.map(function(elem,idx){
      return <div key={idx}>
      <Card elem={elem}/>
      </div>
    })
  }

  return (
    <div className='bg-black text-white overflow-auto p-4  h-screen'>
         <div className='flex flex-wrap gap-3 p-2'>
            {printuserdata}
       </div>
       <div className='flex justify-center items-center p-4 gap-2'>
        <button 
        className='bg-amber-400 text-black px-4 py-2 font-semibold active:scale-95 rounded-xl cursor-pointer' onClick={()=>{
           if(Index>1){
          setIndex(Index-1)
          console.log('prev button clicked')
           }
        }}>
          prev
          </button>
          <h4>Page {Index}</h4>
        <button 
        className='bg-amber-400 text-black px-4 py-2 font-semibold active:scale-95 rounded-xl cursor-pointer' onClick={()=>{
           setIndex(Index+1)
          console.log('next button clicked')
        }}>
          next
        </button>
       </div>
      
    </div>
  )
}

export default App
 