import { useState } from "react";
import Header from "../components/Header";
import Sidenav from "../components/sideNav";
import { toast, ToastContainer } from "react-toastify";

import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

const CancelBooking = () => {
  const [bookingId, setBookingId] = useState("");

  const handleClick = async () => {
    if (!bookingId) {
      toast.error("Please enter Booking ID");
      return;
    }

    try {
      const user_id = "USER_ID_HERE"; 
      const response = await fetch(`/api/booking/${bookingId}?user_id=${user_id}`, {
        method: "PUT",
      });

      if (response.ok) {
        toast.success("Booking cancelled successfully");
      } else {
        toast.error("Cannot cancel this booking");
      }
    } catch (err) {
      toast.error("Something went wrong");
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <Header />
      <div style={{ display: "flex" }}>
        <Sidenav nav="/booking" />
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            height: "80vh",
            gap: "20px",
          }}
        >
          <h2>Cancel Booking</h2>
          <div className="mbsc-row">
            <div className="mbsc-col-12 mbsc-col-md-6 mbsc-col-lg-3">
              <TextField
                label="Booking Id"
                variant="outlined"
                fullWidth
                value={bookingId}
                onChange={(e) => setBookingId(e.target.value)}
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
                Cancel Booking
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

export default CancelBooking;