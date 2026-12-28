"use client";
import { useState } from "react";
import Select from "./ui/Select";

export default function PositionsPerSessionSelect() {
  const [value, setValue] = useState(
    () => localStorage.getItem("positionsPerSession") ?? "all",
  );
  return (
    <Select
      value={value}
      onChange={(e) => {
        setValue(e.target.value);
        localStorage.setItem("positionsPerSession", e.target.value);
      }}
    >
      <option value="10">10</option>
      <option value="20">20</option>
      <option value="30">30</option>
      <option value="50">50</option>
      <option value="all">All</option>
    </Select>
  );
}
