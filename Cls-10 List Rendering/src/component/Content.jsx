import React, { useState } from 'react'
import Shop from './Shop'
import { CiTrash } from "react-icons/ci";



const Content = () => {

  let [items, setItems] = useState([
    { id: 1, label: "HTML & CSS", checked: true },
    { id: 2, label: "JavaScript", checked: true },
    { id: 3, label: "React JS", checked: false },
  ]);
  return (
    <main>
      <ul> 
        <input type="text" />
        <button>Add Course</button>
        {/* unordered list  */}
        {
        items.map((items)=>{ // map ngurathu oru for loop based func , idhu return dhan pannum , 
          return (
            <li key={items.id}>
              {/* react ku ena render pananum ngurathu theriyanum ngurathu kaga dhan key use pandrom  */}
              <input type="checkbox" checked={items.checked} />
              <label> {items.label}</label>
              <CiTrash role="button" tabIndex={0} />
            </li>
          );
        })
        }
      </ul>
    {/* <Shop /> */}
    </main>
  )
}

export default Content