
import React from "react";

export default function Table({ data }) {
  if (!data.length) return null;
  return (
    <table border="1">
      <thead>
        <tr>
          {Object.keys(data[0]).map(k=><th key={k}>{k}</th>)}
        </tr>
      </thead>
      <tbody>
        {data.map((row,i)=>(
          <tr key={i}>
            {Object.values(row).map((v,j)=><td key={j}>{JSON.stringify(v)}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
