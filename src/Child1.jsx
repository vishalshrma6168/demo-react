import React from 'react'
import { UserContext } from './UserContext'
import { useContext } from 'react'
function Child1() {
    const user=useContext(UserContext)
  return (

    <>
    <h1>hello {user}</h1>
    </>
  )
}

export default Child1