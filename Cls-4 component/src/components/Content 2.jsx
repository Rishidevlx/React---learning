import React, { Component } from 'react'


let user ={id : 3, Con_num :85906055555};
console.log(user.Con_num);// normal 

// after destructure 
let {id , Con_num} = user
console.log(Con_num);

export default class Content_two extends Component {
  render() {
    return (
      <div> Content 2</div>
    )
  }
}
