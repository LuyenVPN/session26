import React, { useState } from 'react'
import { useSearchParams } from 'react-router-dom'

export default function B3() {
    const [name, setStudentName] = useState("")
    const [searchName, setSearchParams] = useSearchParams()

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setStudentName(e.target.value)
    }
    const handleClick = () => {
        setSearchParams({ studentName: name})
    }

    return (
        <div>
            <h1>Bai Tap 3</h1>
            <input
                type="text"
                placeholder="Nhap tu khoa can tim"
                onChange={handleChange}
            />
            <button onClick={handleClick}>Tim kiem</button>
        </div>
    )
}
