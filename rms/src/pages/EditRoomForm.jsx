import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Sidenav from "../components/sideNav";
import { ToastContainer, toast } from "react-toastify";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const EditRoomForm = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const room = location.state?.room;

 
  const [formData, setFormData] = useState({
    RoomName: "",
    capacity: "",
    Location: "",
  });

  const loggedUser = JSON.parse(sessionStorage.getItem("loggedUser") || "{}");

  useEffect(() => {
    if (room) {
      setFormData({
        
        RoomName: room.RoomName || room.roomName || "",
        capacity: room.capacity || room.Capacity || "",
        Location: room.Location || room.location || "",
      });
    }
  }, [room]);

  const handleChange = (e) => {
    setFormData({ 
      ...formData, 
      [e.target.name]: e.target.value 
    });
  };

  const handleUpdate = async () => {
    
    if (!formData.RoomName || !formData.capacity || !formData.Location) {
      toast.error("All fields are required");
      return;
    }

    try {
     
      await axios.put(
        `http://localhost:5057/api/Room/UpdateRoom/${id}?user_id=${loggedUser.user_Id}`,
        {
          RoomName: formData.RoomName,
          capacity: Number(formData.capacity), 
          Location: formData.Location
        }
      );

      toast.success("Room updated successfully");
      

      setTimeout(() => navigate("/editroom"), 1500);
      
    } catch (error) {
      console.error(error);

      const errorMsg = error.response?.data?.message || "Update failed";
      toast.error(errorMsg);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <Header />
      <div style={{ display: "flex" }}>
        <Sidenav nav={"/room"} />

        <div style={{ width: "100%", display: "flex", justifyContent: "center", alignItems: "center", height: "80vh" }}>
          <div style={{ width: "400px", display: "flex", flexDirection: "column", gap: "20px" }}>
            <h2>Edit Room</h2>

            <TextField
              label="Room Name"
              name="RoomName" 
              value={formData.RoomName}
              onChange={handleChange}
              fullWidth
            />
            <TextField
              label="Capacity"
              name="capacity"
              type="number"
              value={formData.capacity}
              onChange={handleChange}
              fullWidth
            />
            <TextField
              label="Location"
              name="Location"
              value={formData.Location}
              onChange={handleChange}
              fullWidth
            />

            <Button
              variant="contained"
              sx={{ backgroundColor: "#009688", color: "#fff" }}
              fullWidth
              onClick={handleUpdate}
            >
              Update Room
            </Button>
          </div>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default EditRoomForm;