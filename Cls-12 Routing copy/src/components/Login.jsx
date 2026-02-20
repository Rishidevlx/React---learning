import React from 'react'
import { useParams } from 'react-router'

const Login = () => {
  console.log(useParams())
  let {Uname} = useParams()
  return (
    <div>
      <h1>Login - {Uname}</h1>
      
    </div>
  )
}

export default Login