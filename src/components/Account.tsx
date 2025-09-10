import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Account() {
    const navigate = useNavigate()
    const handleOut = () => {
        localStorage.setItem("isLogin", "false")
        navigate("/login") 
    }
  return (
    <div>
      <h1>Trang Account</h1>
      <button onClick={handleOut}>Dang xuat</button>
    </div>
  )
}
