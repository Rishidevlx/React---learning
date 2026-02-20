import React, { Component } from 'react'
import {UserContext} from '../App'
export default class Footer extends Component {

  render() {
    let date = new Date()
    return (
      <footer>
        <h2>Footer</h2>
        <UserContext.Consumer>
        {
          ({user})=>{
            return(
              <h3>{user.Uname}@ {date.getFullYear()}</h3>
            )
          }
        }
        </UserContext.Consumer>
      </footer>
    )
  }
}
