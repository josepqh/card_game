import React, { useState, useEffect } from 'react'
import './App.css'

export default function App() {
  const [data, setdata] = useState([1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8])
  const [selected, setselected] = useState([])
  useEffect(()=>{
    editNumPlace()
  }, [])
  
  const editNumPlace=()=>{
    let a = [...data]
    for(let i=0; i<a.length; i++){
      let x = getRandomArbitrary(0, a.length)
      let d = a[i]
      a[i] = a[x]
      a[x] = d
    }
    setdata([...a])
  }

  function getRandomArbitrary(min, max) {
  return parseInt(Math.random() * (max - min) + min);
  } 

  const clickedItem=(key)=>{
    let a = [...selected]
    if (a.includes(key)) return
    if(a.length<16){
          if(a.length%2===0){
      a.push(key)
    }else {
      let x = data[key]
      let y = data[a[a.length-1]]
      if(x===y){
        a.push(key)
      }else{
        a.push(key)
        setselected([...a])
        setTimeout(()=>{
          a.splice(a.length-2, 2)
          setselected([...a])
        },300)
      }
    }
    setselected([...a]) 
  }
    }


  return (
    <div className='big_box'>
      <div className='game_box'>
        {
          data.map((item, key)=>{
            return (<div key={key} onClick={()=>{clickedItem(key)}}
            className={`game_item game_item_${item}
            ${selected.indexOf(key)!==-1 ? 'selected' : ''}`}></div>)
          })
        }
      </div>
    </div>
  );
}