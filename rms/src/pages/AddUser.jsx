import Header from "../components/Header";
import Sidenav from "../components/sideNav";
import Cards from "../components/Cards";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";

import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useState } from "react";
import axios from "axios";

const AddUser = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("");
  const [address, setAddress] = useState("");
  const navigate = useNavigate(); 

  const handleClick = async () => {
    try {
      // Get logged-in admin user from sessionStorage
      const loggedUser = JSON.parse(sessionStorage.getItem("loggedUser") || "{}");

      if (!loggedUser?.user_Id) {
        toast.error("You must be logged in as admin to add users");
        return;
      }

      // Prepare payload matching backend model
      const payload = {
        Name: name,
        Phone: phone,
        Role: role,
        Address: address
      };

     
      const response = await axios.post(
        `http://localhost:5057/api/User/AddUser?userid=${loggedUser.user_Id}`,
        payload,
        { headers: { "Content-Type": "application/json" } }
      );

      if (response.status === 200) {
        toast.success("User added successfully!");
        setTimeout(() => navigate("/user"), 1500);
        

        
      } else {
        toast.error("Failed to add user.");
      }

    } catch (error) {
      console.error("Add User Error:", error);
      toast.error("Server error or invalid input.");
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <Header />

      <div style={{ display: "flex" }}>
        <Sidenav nav={"/user"} />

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
          <h2>Add User</h2>

          <div className="mbsc-row">
            <div className="mbsc-col-12 mbsc-col-md-6 mbsc-col-lg-3">
              <TextField
                label="Name"
                variant="outlined"
                fullWidth
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          </div>

          <div className="mbsc-row">
            <div className="mbsc-col-12 mbsc-col-lg-6">
              <TextField
                label="Phone"
                variant="outlined"
                fullWidth
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
          </div>

          <div className="mbsc-row">
            <div className="mbsc-col-12 mbsc-col-md-6 mbsc-col-lg-3">
              <TextField
                label="Role"
                variant="outlined"
                fullWidth
                value={role}
                onChange={(e) => setRole(e.target.value)}
              />
            </div>
          </div>

          <div className="mbsc-row">
            <div className="mbsc-col-12 mbsc-col-md-6 mbsc-col-lg-3">
              <TextField
                label="Address"
                variant="outlined"
                fullWidth
                value={address}
                onChange={(e) => setAddress(e.target.value)}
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
                Create User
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

export default AddUser;