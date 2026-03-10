import Header from "../components/Header";
import Sidenav from "../components/sideNav";
import Cards from "../components/Cards";
import { toast, ToastContainer } from "react-toastify";

import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

const AddRoom = () => {

  const handleClick = (name) => {
    toast.success(`${name} clicked!`);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <Header />

      <div style={{ display: "flex" }}>
        <Sidenav />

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
          <div className="mbsc-row">
            <div className="mbsc-col-12 mbsc-col-md-6 mbsc-col-lg-3">
              <TextField label="Room Name" variant="outlined" fullWidth />
            </div>
          </div>

           <div className="mbsc-row">
                 <div className="mbsc-col-12 mbsc-col-lg-6">
                <TextField label="Capacity" variant="outlined" fullWidth />
                </div>
           </div>
           
          

          <div className="mbsc-row">
            <div className="mbsc-col-12 mbsc-col-md-6 mbsc-col-lg-3">
              <TextField label="Location" variant="outlined" fullWidth />
            </div>
          </div>

          {/* <div className="mbsc-row">
                <div className="mbsc-col-12 mbsc-col-md-6 mbsc-col-lg-3">
              <TextField label="Address" variant="outlined" fullWidth />
            </div>
          </div> */}
                 
          <div className="mbsc-row">
            <div className="mbsc-col-12 mbsc-col-md-12 mbsc-col-lg-3">
              <Button variant="contained" sx={{ backgroundColor: "#009688", color: "#fff" }} fullWidth>
                Create Booking
              </Button>
            </div>
          </div>
        </div>
      </div>

      <ToastContainer />
    </div>
  );
};

export default AddRoom;