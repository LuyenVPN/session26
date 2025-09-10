import React from 'react'
import { useParams } from 'react-router-dom'

export default function Student() {
    const {name}=useParams()
  return (
    <div>
      <h1>Bai Tap 2</h1>
      <h3>Ten hoc sinh: {name}</h3>
    </div>
  )
}
