import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Sidenav from "../components/sideNav";
import { ToastContainer, toast } from "react-toastify";
import { 
  Table, TableBody, TableCell, TableContainer, 
  TableHead, TableRow, Paper, Button 
} from "@mui/material";
import axios from "axios";

const ViewRoom = () => {

  const [rooms, setRooms] = useState([]);
  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(1);

  const fetchRooms = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5057/api/Room/GetRoom?pageNumber=${pageNumber}&pageSize=${pageSize}`
      );



      const rawData = res.data.Data || res.data.data || res.data || [];
      const finalRooms = Array.isArray(rawData) ? rawData : [];
      
      const finalTotalPages = res.data.TotalPages || res.data.totalPages || 1;

      setRooms(finalRooms);
      setTotalPages(finalTotalPages);
    } catch (error) {
      toast.error("Failed to fetch rooms");
      console.error("Fetch Error:", error);
      setRooms([]); 
    }
  };

  useEffect(() => {
    fetchRooms();
  }, [pageNumber]);

  const handlePrev = () => {
    if (pageNumber > 1) setPageNumber((prev) => prev - 1);
  };

  const handleNext = () => {
    if (pageNumber < totalPages) setPageNumber((prev) => prev + 1);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <Header />
      <div style={{ display: "flex" }}>
        <Sidenav nav={"/room"} />

        <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: "20px", padding: "20px" }}>
          <h2>Rooms List</h2>

          <TableContainer component={Paper} sx={{ maxWidth: 800 }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell><strong>Room Name</strong></TableCell>
                  <TableCell><strong>Capacity</strong></TableCell>
                  <TableCell><strong>Location</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rooms && rooms.length > 0 ? (
                  rooms.map((room, index) => (
                    <TableRow key={index}>

                      <TableCell>{room.RoomName || room.roomName || "N/A"}</TableCell>
                      <TableCell>{room.capacity !== undefined ? room.capacity : room.Capacity}</TableCell>
                      <TableCell>{room.Location || room.location || "N/A"}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={3} align="center">
                      No rooms found or loading...
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>

          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <Button variant="contained" disabled={pageNumber === 1} onClick={handlePrev}>
              Previous
            </Button>
            <span> Page {pageNumber} of {totalPages} </span>
            <Button variant="contained" disabled={pageNumber >= totalPages} onClick={handleNext}>
              Next
            </Button>
          </div>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default ViewRoom;