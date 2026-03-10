import Header from "../components/Header";
import Sidenav from "../components/sideNav";
import { toast, ToastContainer } from "react-toastify";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddBooking = () => {
  const [day, setDay] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [roomId, setRoomId] = useState("");
  const [userId, setUserId] = useState("");
  const [status, setStatus] = useState("");
  const navigate = useNavigate(); 

  const handleClick = async () => {
    try {
      if (!day || !from || !to || !roomId || !userId || !status) {
        toast.error("Please fill all fields");
        return;
      }

      const payload = {
        Day: new Date(day),
        From: from,
        TO: to,
        Room_Id: roomId,
        User_Id: userId,
        Status: status
      };

      const response = await axios.post(
        "http://localhost:5057/api/Booking/Addbooking",
        payload,
        { headers: { "Content-Type": "application/json" } }
      );

      if (response.status === 200) {
        toast.success("Booking created successfully!");
        setTimeout(() => navigate("/booking"), 1500);
      } else {
        toast.error("Failed to create booking");
      }
    } catch (error) {
      console.error("Booking Error:", error);
      toast.error("Error creating booking. Check date/time and room availability");
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <Header />

      <div style={{ display: "flex" }}>
        <Sidenav nav={"/booking"} />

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
          <h2>Create Booking</h2>

          <div className="mbsc-row">
            <div className="mbsc-col-12 mbsc-col-md-6 mbsc-col-lg-3">
              <TextField
                label="Day"
                type="date"
                InputLabelProps={{ shrink: true }}
                variant="outlined"
                fullWidth
                value={day}
                onChange={(e) => setDay(e.target.value)}
              />
            </div>
          </div>

          <div className="mbsc-row">
            <div className="mbsc-col-12 mbsc-col-lg-6">
              <TextField
                label="From (HH:MM)"
                variant="outlined"
                fullWidth
                value={from}
                onChange={(e) => setFrom(e.target.value)}
              />
            </div>
          </div>

          <div className="mbsc-row">
            <div className="mbsc-col-12 mbsc-col-md-6 mbsc-col-lg-3">
              <TextField
                label="To (HH:MM)"
                variant="outlined"
                fullWidth
                value={to}
                onChange={(e) => setTo(e.target.value)}
              />
            </div>
          </div>

          <div className="mbsc-row">
            <div className="mbsc-col-12 mbsc-col-md-6 mbsc-col-lg-3">
              <TextField
                label="Room ID"
                variant="outlined"
                fullWidth
                value={roomId}
                onChange={(e) => setRoomId(e.target.value)}
              />
            </div>
          </div>

          <div className="mbsc-row">
            <div className="mbsc-col-12 mbsc-col-md-6 mbsc-col-lg-3">
              <TextField
                label="User ID"
                variant="outlined"
                fullWidth
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
              />
            </div>
          </div>

          <div className="mbsc-row">
            <div className="mbsc-col-12 mbsc-col-md-6 mbsc-col-lg-3">
              <TextField
                label="Status"
                variant="outlined"
                fullWidth
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              />
            </div>
          </div>

          <div className="mbsc-row">
            <div className="mbsc-col-12 mbsc-col-md-12 mbsc-col-lg-6">
              <Button
                variant="contained"
                sx={{ backgroundColor: "#009688", color: "#fff" }}
                fullWidth
                onClick={handleClick}
              >
                Create Booking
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

export default AddBooking;
