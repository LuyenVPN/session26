import React from "react";
import { useParams } from "react-router-dom";


export default function Team() {
    const fakeTeams = [
    { id: "1", name: "Iphone 17" , price:"10.000 VND"},
    { id: "2", name: "Samsung S25" , price:"25.000 VND" },
    { id: "3", name: "Realme 15", price:"55.000 VND" },
  ];
  const { teamId } = useParams();
  const team = fakeTeams.find((t) => t.id === teamId);

  if (!team) return <div>Khong tim thay</div>;

  return (
    <div>
      <h3>Chi tiet team:</h3>
      <div>Id: {team.id}</div>
      <div>Ten san pham: {team.name}</div>
      <div>Gia san pham: {team.price}</div>
    </div>
  );
}
