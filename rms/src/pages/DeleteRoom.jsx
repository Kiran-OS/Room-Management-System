import { useEffect, useState } from "react";
import Header from "../components/Header";
import Sidenav from "../components/sideNav";
import { ToastContainer, toast } from "react-toastify";
import { 
  Table, TableBody, TableCell, TableContainer, 
  TableHead, TableRow, Paper, Button 
} from "@mui/material";
import axios from "axios";

const DeleteRoom = () => {
  const [rooms, setRooms] = useState([]);
  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const fetchRooms = async () => {
    setIsLoading(true);
    try {
      const res = await axios.get(
        `http://localhost:5057/api/Room/GetRoom?pageNumber=${pageNumber}&pageSize=${pageSize}`
      );
      
      console.log("Fetch Rooms - Full Response:", res.data);

      const responseData = res.data;
      let finalRooms = responseData.data || responseData.Data || [];
      let finalTotalPages = responseData.total_pages || responseData.TotalPages || 1;
      
      setRooms(Array.isArray(finalRooms) ? finalRooms : []);
      setTotalPages(finalTotalPages);
    } catch (error) {
      console.error("Error fetching rooms:", error);
      toast.error("Failed to fetch rooms");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, [pageNumber]);

  const handleDelete = async (room) => {
    console.log("--- DELETE PROCESS STARTED ---");
    console.log("Target Room Object:", room);

    try {
      const loggedUserData = sessionStorage.getItem("loggedUser");
      if (!loggedUserData) {
        console.error("No loggedUser found in sessionStorage");
        toast.error("Admin session not found.");
        return;
      }

      const loggedUser = JSON.parse(loggedUserData);
      const adminUserId = loggedUser.user_Id || loggedUser.User_Id;
      
      // Try both casings for Room ID
      const roomIdToDelete = room.room_Id || room.Room_Id;

      console.log("Parsed Admin ID:", adminUserId);
      console.log("Parsed Room ID to Delete:", roomIdToDelete);

      if (!roomIdToDelete || !adminUserId) {
        toast.error("Missing ID information. Check console.");
        return;
      }

      const url = `http://localhost:5057/api/Room/${roomIdToDelete}`;
      console.log("Constructed URL:", url);
      console.log("Query Parameter (user_id):", adminUserId);

      const response = await axios.delete(url, {
        params: { user_id: adminUserId }
      });

      console.log("Server Response Status:", response.status);
      console.log("Server Response Data:", response.data);

      if (response.status === 200) {
        toast.success("Room deleted successfully");
        fetchRooms();
      }
    } catch (error) {
      console.error("--- FULL DELETE ERROR ---");
      if (error.response) {
        console.error("Status Code:", error.response.status);
        console.error("Response Data:", error.response.data);
      } else {
        console.error("Error Message:", error.message);
      }
      toast.error(error.response?.data?.message || "Failed to delete room.");
    }
    console.log("--- DELETE PROCESS ENDED ---");
  };

  const handlePrev = () => pageNumber > 1 && setPageNumber(p => p - 1);
  const handleNext = () => pageNumber < totalPages && setPageNumber(p => p + 1);

  // Fixed helper function to handle property casing safely
  const getRoomProperty = (room, property) => {
    const variations = {
      roomName: ['roomName', 'RoomName'],
      capacity: ['capacity', 'Capacity'],
      location: ['location', 'Location']
    };
    
    const possibleKeys = variations[property];
    for (const key of possibleKeys) {
      if (room[key] !== undefined) return room[key];
    }
    return 'N/A';
  };

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <Header />
      <div style={{ display: "flex" }}>
        <Sidenav nav={"/room"} />
        <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: "20px", padding: "20px" }}>
          <h2>Delete Rooms</h2>
          <TableContainer component={Paper} sx={{ maxWidth: 800 }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell><strong>Room Name</strong></TableCell>
                  <TableCell><strong>Capacity</strong></TableCell>
                  <TableCell><strong>Location</strong></TableCell>
                  <TableCell align="center"><strong>Action</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {isLoading ? (
                  <TableRow><TableCell colSpan={4} align="center">Loading...</TableCell></TableRow>
                ) : rooms.length > 0 ? (
                  rooms.map((room, index) => (
                    <TableRow key={room.room_Id || room.Room_Id || index}>
                      <TableCell>{getRoomProperty(room, 'roomName')}</TableCell>
                      <TableCell>{getRoomProperty(room, 'capacity')}</TableCell>
                      <TableCell>{getRoomProperty(room, 'location')}</TableCell>
                      <TableCell align="center">
                        <Button 
                          variant="contained" 
                          sx={{ backgroundColor: "#009688", color: "#fff", "&:hover": { backgroundColor: "#00796b" } }}
                          onClick={() => handleDelete(room)}
                        >
                          Delete
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow><TableCell colSpan={4} align="center">No rooms found.</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <Button variant="contained" disabled={pageNumber === 1 || isLoading} onClick={handlePrev}>Previous</Button>
            <span> Page {pageNumber} of {totalPages} </span>
            <Button variant="contained" disabled={pageNumber >= totalPages || isLoading} onClick={handleNext}>Next</Button>
          </div>
        </div>
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default DeleteRoom;