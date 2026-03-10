import Header from "../components/Header";
import Sidenav from "../components/sideNav";
import { toast, ToastContainer } from "react-toastify";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


const AddRoom = () => {
  const [roomName, setRoomName] = useState("");
  const [capacity, setCapacity] = useState("");
  const [location, setLocation] = useState("");
  const navigate = useNavigate(); 

  const handleClick = async () => {
    try {
      // Get logged-in user from session storage
      const loggedUser = JSON.parse(sessionStorage.getItem("loggedUser") || "{}");
      if (!loggedUser?.user_Id) {
        toast.error("You must be logged in as admin to add a room");
        return;
      }

      // Prepare payload for backend
      const payload = {
        RoomName: roomName,
        capacity: parseInt(capacity, 10),
        Location: location
      };

      // POST request to backend
      const response = await axios.post(
        `http://localhost:5057/api/Room/AddRoom?user_id=${loggedUser.user_Id}`,
        payload,
        { headers: { "Content-Type": "application/json" } }
      );

      if (response.status === 200) {
        toast.success("Room added successfully!");
        setTimeout(() => navigate("/room"), 1500);

      } else {
        toast.error("Failed to add room");
      }

    } catch (error) {
      console.error("Add Room Error:", error);
      toast.error("Server error or invalid input");
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <Header />

      <div style={{ display: "flex" }}>
        <Sidenav nav={"/room"} />

        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            height: "80vh",
            gap: "20px"
          }}
        >
          <h2>Add Room</h2>

          <div className="mbsc-row">
            <div className="mbsc-col-12 mbsc-col-md-6 mbsc-col-lg-3">
              <TextField
                label="Room Name"
                variant="outlined"
                fullWidth
                value={roomName}
                onChange={(e) => setRoomName(e.target.value)}
              />
            </div>
          </div>

          <div className="mbsc-row">
            <div className="mbsc-col-12 mbsc-col-lg-6">
              <TextField
                label="Capacity"
                variant="outlined"
                fullWidth
                type="number"
                value={capacity}
                onChange={(e) => setCapacity(e.target.value)}
              />
            </div>
          </div>

          <div className="mbsc-row">
            <div className="mbsc-col-12 mbsc-col-md-6 mbsc-col-lg-3">
              <TextField
                label="Location"
                variant="outlined"
                fullWidth
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
          </div>

          <div className="mbsc-row">
            <div className="mbsc-col-12 mbsc-col-md-12 mbsc-col-lg-3">
              <Button
                variant="contained"
                sx={{ backgroundColor: "#009688", color: "#fff" }}
                fullWidth
                onClick={handleClick}
              >
                Create Room
              </Button>
            </div>
          </div>
        </div>
      </div>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  );
};

export default AddRoom;