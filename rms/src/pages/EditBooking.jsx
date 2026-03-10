import Header from "../components/Header";
import Sidenav from "../components/sideNav";
import Cards from "../components/Cards";
import { toast, ToastContainer } from "react-toastify";

import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

const AddUser = () => {

  const handleClick = (name) => {
    toast.success(`${name} `);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <Header />

      <div style={{ display: "flex" }}>
        <Sidenav nav={"/booking"}/>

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
          <h2>Edit Booking</h2>
          <div className="mbsc-row">
            <div className="mbsc-col-12 mbsc-col-md-6 mbsc-col-lg-3">
              <TextField label="Name" variant="outlined" fullWidth />
            </div>
          </div>

          <div className="mbsc-row">
            <div className="mbsc-col-12 mbsc-col-lg-6">
              <TextField label="Phone" variant="outlined" fullWidth />
            </div>
          </div>

          <div className="mbsc-row">
            <div className="mbsc-col-12 mbsc-col-md-6 mbsc-col-lg-3">
              <TextField label="Role" variant="outlined" fullWidth />
            </div>
          </div>

          <div className="mbsc-row">
            <div className="mbsc-col-12 mbsc-col-md-6 mbsc-col-lg-3">
              <TextField label="Address" variant="outlined" fullWidth />
            </div>
          </div>

          <div className="mbsc-row">
            <div className="mbsc-col-12 mbsc-col-md-12 mbsc-col-lg-6">
                <Button
                    variant="contained"
                    sx={{ backgroundColor: "#009688", color: "#fff" }}
                    fullWidth
                    onClick={() => handleClick("User Added successfully")}
                >
                    Edit Booking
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