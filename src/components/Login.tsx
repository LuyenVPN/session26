import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
    const navigate = useNavigate()

    const handleClick = () => {
        localStorage.setItem("isLogin", "true")
        navigate("/account") 
    }
    return (
        <div>
            <h1>Trang Dang Nhap</h1>
            <button onClick={handleClick}>Dang nhap</button>
        </div>
    )
}
