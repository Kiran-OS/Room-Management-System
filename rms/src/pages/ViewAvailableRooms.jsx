import React, { useState } from "react";
import Header from "../components/Header";
import Sidenav from "../components/sideNav";
import { ToastContainer, toast } from "react-toastify";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button, TextField } from "@mui/material";
import axios from "axios";

const ViewAvailableRooms = () => {
  const [rooms, setRooms] = useState([]);
  const [timeRange, setTimeRange] = useState({ from: "09:00", to: "10:00" });
  const [pageNumber, setPageNumber] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchAvailable = async (page = 1) => {
    try {

      if (timeRange.from >= timeRange.to) {
        toast.error("End time must be greater than start time");
        return;
      }

      const res = await axios.get(
        "http://localhost:5057/api/Booking/Viewslots",
        {
          params: {
            from: timeRange.from,
            to: timeRange.to,
            pageNumber: page,
            pageSize: 10
          }
        }
      );

      const dataArray = res.data?.Data || res.data?.data || [];

      setRooms(Array.isArray(dataArray) ? dataArray : []);
      setTotalPages(res.data?.TotalPages || res.data?.totalPages || 1);
      setPageNumber(page);

    } catch (error) {
      toast.error("Error fetching rooms");
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <Header />
      <div style={{ display: "flex" }}>
        <Sidenav nav={"/booking"} />
        <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: "20px", padding: "20px" }}>
          
          <h2>Available Rooms</h2>

          <div style={{ display: "flex", gap: "20px", marginBottom: "10px", alignItems: "center" }}>
            
            <TextField
              type="time"
              label="From"
              value={timeRange.from}
              onChange={(e) => setTimeRange({ ...timeRange, from: e.target.value })}
              InputLabelProps={{ shrink: true }}
            />

            <TextField
              type="time"
              label="To"
              value={timeRange.to}
              onChange={(e) => setTimeRange({ ...timeRange, to: e.target.value })}
              InputLabelProps={{ shrink: true }}
            />

            <Button
              variant="contained"
              onClick={() => fetchAvailable(1)}
              sx={{ backgroundColor: "#009688" }}
            >
              Check Slots
            </Button>

          </div>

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
                {rooms.length > 0 ? (
                  rooms.map((row, index) => (
                    <TableRow key={index}>
                      <TableCell>{row.RoomName || row.roomName}</TableCell>
                      <TableCell>{row.capacity ?? row.Capacity}</TableCell>
                      <TableCell>{row.Location || row.location}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={3} align="center">
                      No rooms available
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>

            </Table>
          </TableContainer>

          {/* Pagination */}
          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            
            <Button
              variant="outlined"
              disabled={pageNumber === 1}
              onClick={() => fetchAvailable(pageNumber - 1)}
            >
              Previous
            </Button>

            <span>Page {pageNumber} / {totalPages}</span>

            <Button
              variant="outlined"
              disabled={pageNumber === totalPages}
              onClick={() => fetchAvailable(pageNumber + 1)}
            >
              Next
            </Button>

          </div>

        </div>
      </div>

      <ToastContainer />
    </div>
  );
};

export default ViewAvailableRooms;