// import React, { useState } from 'react'
// import { useSearchParams } from 'react-router-dom'

// export default function B4() {
//     const [name, setStudentName] = useState("")
//     const [studentName, setSearchParams] = useSearchParams()

//     const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//         setStudentName(e.target.value)
//     }
//     const handleClick = () => {
//         setSearchParams({ studentName: name })
//     }
//      const search = studentName.get("studentName") || ""
//     return (
//         <div>
//             <h1>Bai Tap 4</h1>
//             <input
//                 type="text"
//                 placeholder="Nhap tu khoa can tim"
//                 onChange={handleChange}
//             />
//             <button onClick={handleClick}>Tim kiem</button>
//             <p>Tu can tim la: {search}</p>
//         </div>
//     )
// }
// import React from 'react'

import { useState, type ChangeEvent } from "react";
import { useSearchParams } from "react-router-dom";

export default function Student() {
  const [studentName, setStudentName] = useState("");
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setStudentName(e.target.value);
  };
  const [searchName, setSearchParamName] = useSearchParams();

  const handleClick = () => {
    setSearchParamName({
      studentName: studentName,
      age: "18",
    });
  };
  return (
    <div>
      Trang học sinh
      <input
        type="text"
        placeholder="nhập tên sinh viên"
        onChange={handleChange}
      />
      <button onClick={handleClick}>tìm kiếm!</button>
      <p> giá trị vừa tìm kiếm: {searchName.get("studentName")} </p>
    </div>
  );
}