import React from 'react'
import data from '../../Data'

function Databtn({menuitems,filteritems,setItems}) {
  return (
    <div>
    <button>
        {
            menuitems.map((val)=>(
              <button className='btn-dark text-white p-1 px-2 mx-2 btn fw-bold mt-2 mb-2'
              onClick={()=>{filteritems(val)}}
              >
                {val}
              </button>
            ))
        }
        <button className='btn-dark text-white p-1 px-2 mx-2 btn fw-bold mt-2 mb-2'
        onClick={()=>{setItems(data)}}
        >
                all
              </button>
    </button>
     
    </div>
  )
}

export default Databtn
