import Designer from "../assets/Designer.png";
import { toast, ToastContainer } from "react-toastify";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


const Login = () => {
  const [name, setName] = useState("");
  const [userId, setUserId] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5057/api/User/GetAll?pageNumber=1&pageSize=100"
      );

      const users = response.data.data;

      const matchedUser = users.find(
        (user) =>
          user.name?.toLowerCase() === name.toLowerCase() &&
          String(user.user_Id) === String(userId)
      );

      if (!matchedUser) {
        toast.error("Invalid Name or UserId");
        return;
      }

      sessionStorage.setItem("loggedUser", JSON.stringify(matchedUser));
      
        toast.success("Login Successful!");
        navigate("/booking");

    } catch (error) {
      console.error(error);
      toast.error("Server unreachable");
    }
  };

  return (
    <>
      <ToastContainer />

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
          background: "teal",
          height: "100px",
          borderBottom: "solid black",
        }}
      >
        <img src={Designer} alt="Room logo" style={{ height: "70px" }} />

        <nav
          style={{
            display: "flex",
            alignItems: "center",
            fontFamily: "sans-serif",
            fontWeight: "bolder",
            fontSize: "20px",
            color: "white",
            justifyContent: "center",
          }}
        >
          Room Management System
        </nav>

        <div style={{ width: "fit-content" }}></div>
      </div>

      <div style={{ display: "flex", height: "calc(100vh - 100px)" }}>
        <div
          style={{
            background: "oklch(55.2% 0.016 285.938)",
            width: "200px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            paddingTop: "20px",
          }}
        >
          <div style={{ marginBottom: "40px", cursor: "pointer" }}></div>
        </div>

        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: "350px",
              padding: "30px",
              background: "white",
              borderRadius: "10px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              textAlign: "center",
            }}
          >
            <h2
              style={{
                margin: 0,
                color: "#00796b",
                fontFamily: "sans-serif",
                fontWeight: "bolder",
              }}
            >
              Login
            </h2>

            <TextField
              label="Name"
              variant="outlined"
              fullWidth
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <TextField
              label="UserId"
              variant="outlined"
              fullWidth
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
            />

            <Button
              variant="contained"
              sx={{ backgroundColor: "#009688", color: "#fff" }}
              fullWidth
              onClick={handleLogin}
            >
              Login
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;