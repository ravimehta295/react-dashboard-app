
import { DataGrid } from "@mui/x-data-grid";
import { Button, Container, TextField, MenuItem } from "@mui/material";
import { useEffect, useState } from "react";
import axios from "axios";
import { exportCSV, exportPDF } from "./export";

export default function Dashboard({admin}){
  const [rows,setRows]=useState([]);
  const [search,setSearch]=useState("");

  useEffect(()=>{
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then(r=>setRows(r.data.map(d=>({...d,id:d.id}))));
  },[]);

  const filtered = rows.filter(r=>r.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <Container>
      <h2>{admin?"Admin":"User"} Dashboard</h2>
      <TextField label="Search Name" onChange={e=>setSearch(e.target.value)} />
      <Button onClick={()=>exportCSV(filtered)}>CSV</Button>
      <Button onClick={()=>exportPDF(filtered)}>PDF</Button>
      <div style={{height:400}}>
        <DataGrid
          rows={filtered}
          columns={[
            {field:"id"},
            {field:"name", flex:1},
            {field:"email", flex:1}
          ]}
          pageSizeOptions={[5,10]}
        />
      </div>
    </Container>
  );
}
