import Header from "../components/Header";
import Sidenav from "../components/sideNav";
import { ToastContainer, toast } from "react-toastify";

import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useLocation, useNavigate } from "react-router-dom";

const EditUserForm = () => {

  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate(); 

  const user = location.state?.user;

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    role: "",
    address: ""
  });

  const loggedUser = JSON.parse(sessionStorage.getItem("loggedUser"));

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.Name || user.name || "",
        phone: user.Phone || user.phone || "",
        role: user.Role || user.role || "",
        address: user.Address || user.address || ""
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleUpdate = async () => {
    try {

      await axios.put(
        `http://localhost:5057/api/User/Update/${id}?user_id=${loggedUser.user_Id}`,
        formData
      );

      toast.success("User updated successfully");

      
      setTimeout(() => navigate("/edituser"), 1500);

    } catch (error) {
      toast.error("Update failed");
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <Header />

      <div style={{ display: "flex" }}>
        <Sidenav nav={"/edituser"} />

        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "80vh"
          }}
        >
          <div style={{ width: "400px", display: "flex", flexDirection: "column", gap: "20px" }}>

            <h2>Edit User</h2>

            <TextField
              label="Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              fullWidth
            />

            <TextField
              label="Phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              fullWidth
            />

            <TextField
              label="Role"
              name="role"
              value={formData.role}
              onChange={handleChange}
              fullWidth
            />

            <TextField
              label="Address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              fullWidth
            />

            <Button
              variant="contained"
              sx={{ backgroundColor: "#009688", color: "#fff" }}
              fullWidth
              onClick={handleUpdate}
            >
              Update User
            </Button>

          </div>
        </div>
      </div>

      <ToastContainer />
    </div>
  );
};

export default EditUserForm;