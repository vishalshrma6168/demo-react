import React from 'react'
import { UserContext } from './UserContext'
import { useContext } from 'react'

function Child2() {
    const user2=useContext(UserContext)
  return (
    
    <>
    <h1>bye {user2}</h1>
    </>
  )
}

export default Child2