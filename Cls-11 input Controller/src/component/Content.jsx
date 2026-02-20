import React, { useState } from "react";
import Shop from "./Shop";
import { CiTrash } from "react-icons/ci";
import { FaRegEdit } from "react-icons/fa";

const Content = () => {
  let [items, setItems] = useState([
    // course state
    { id: 1, label: "HTML & CSS", checked: true },
    { id: 2, label: "JavaScript", checked: true },
    { id: 3, label: "React JS", checked: false },
  ]);
  let [newitem, setNewItem] = useState(""); // input box state

  let [isedit, setIsEdit] = useState(false); // edit btn state

  let[CurrentEle , setCurrentEle] = useState(null)

  let checkboxHandle = (id) => {
    // checkout box oda checked value ah dynamic ah change pana use pandrom

    let itemValue = items.map((items) => {
      return items.id === id ? { ...items, checked: !items.checked } : items;
    }); // map(state value )
    setItems(itemValue); // state func
  };

  let updatecourse = (id) => {
    //edit btn func
    setIsEdit(true);
    let listitem = items.find(items => items.id === id )
    setNewItem(listitem.label)
    setCurrentEle(id)
  };

  let handleDelete = (id) => {
    let dltitem = items
      .filter((items) => items.id !== id)
      .map((items, index) => {
        return { ...items, id: index + 1 };
      });
    setItems(dltitem);
  }; 

  let handleorSaveitem = ()=>{


    if(isedit){
      let newListitem = items.map((items)=>{
        return items.id === CurrentEle ? {...items , label : newitem } : items
      })
      setItems(newListitem);
      setCurrentEle(null);
      setIsEdit(false);
      setNewItem("");
    }
    else{
      
      setItems([...items, { id: items.length+1, label: newitem , checked : false}])
      setNewItem("");
    }
  }

  
  return (
    <main>
      <ul>
        <div>
          {/* <input type="text" value={newitem} placeholder='Add some Course ' onChange={(e)=>{ console.log(e)}}/> */}
          {/* <input type="text" value={newitem} placeholder='Add some Course ' onChange={(e)=>{ console.log(e.target.value)}}/> */}
          <input
            type="text"
            value={newitem}
            placeholder="Add some Course "
            onChange={(e) => {
              setNewItem(e.target.value);
            }}
          />

          <button onClick={handleorSaveitem}>{isedit ? "save" : "add"}</button>
        </div>
        {/* unordered list  */}
        {items.map((items) => {
          // map ngurathu oru for loop based func , idhu return dhan pannum ,
          return (
            <li key={items.id}>
              {/* react ku ena render pananum ngurathu theriyanum ngurathu kaga dhan key use pandrom  */}
              <input
                type="checkbox"
                checked={items.checked}
                onChange={() => {
                  checkboxHandle(items.id);
                }}
              />
              <label> {items.label}</label>
              <FaRegEdit role="button" tabIndex={0} onClick={() => updatecourse(items.id)} />
              <CiTrash
                role="button"
                tabIndex={0}
                onClick={() => handleDelete(items.id)}
              />
            </li>
          );
        })}
      </ul>
      {/* <Shop /> */}
    </main>
  );
};

export default Content;
