import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Sidenav from "../components/sideNav";
import { ToastContainer, toast } from "react-toastify";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button } from "@mui/material";
import axios from "axios";

const ViewBookingHistory = () => {
  const [bookings, setBookings] = useState([]);
  const [pageNumber, setPageNumber] = useState(1);
  const [totalPages, setTotalPages] = useState(1);


  const sessionData = sessionStorage.getItem("loggedUser");
  const userData = sessionData ? JSON.parse(sessionData) : null;
  const userId = userData?.user_Id; 

  const fetchHistory = async () => {
    if (!userId) {
      toast.error("User session not found. Please login again.");
      return;
    }
    try {
      const res = await axios.get(
        `http://localhost:5057/api/Booking/ViewBookinghistory?id=${userId}&pageNumber=${pageNumber}&pageSize=10`
      );
      const dataArray = res.data?.Data || res.data?.data || [];
      setBookings(Array.isArray(dataArray) ? dataArray : []);
      setTotalPages(res.data?.TotalPages || res.data?.totalPages || 1);
    } catch (error) {
      setBookings([]);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, [pageNumber, userId]);

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <Header />
      <div style={{ display: "flex" }}>
        <Sidenav nav={"/booking"} />
        <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: "20px", padding: "20px" }}>
          <h2>Booking History</h2>
          <TableContainer component={Paper} sx={{ maxWidth: 900 }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell><strong>Room ID</strong></TableCell>
                  <TableCell><strong>From</strong></TableCell>
                  <TableCell><strong>To</strong></TableCell>
                  <TableCell><strong>Status</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {bookings.length > 0 ? (
                  bookings.map((row, index) => (
                    <TableRow key={index}>
                      <TableCell>{row.Room_Id || row.room_Id || "N/A"}</TableCell>
                      <TableCell>{row.From || row.from || "N/A"}</TableCell>
                      <TableCell>{row.TO || row.to || row.To || "N/A"}</TableCell>
                      <TableCell>{row.Status || row.status || "N/A"}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow><TableCell colSpan={4} align="center">No records found</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            <Button variant="contained" disabled={pageNumber === 1} onClick={() => setPageNumber(p => p - 1)}>Prev</Button>
            <span> {pageNumber} / {totalPages} </span>
            <Button variant="contained" disabled={pageNumber >= totalPages} onClick={() => setPageNumber(p => p + 1)}>Next</Button>
          </div>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default ViewBookingHistory;