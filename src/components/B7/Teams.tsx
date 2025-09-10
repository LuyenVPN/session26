import React from "react";
import { Link, Outlet } from "react-router-dom";

export default function Teams() {
  const fakeTeams = [
    { id: "1", name: "San pham 1" },
    { id: "2", name: "San pham 2" },
    { id: "5", name: "San pham 3" },
  ];
  return (
    <div>
      <h2>Danh sach Teams</h2>
      <ul>
        {fakeTeams.map((team) => (
          <li key={team.id}>
            <Link to={team.id}>{team.name}</Link>
          </li>
        ))}
      </ul>
      <Outlet />
    </div>
  );
}
