import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Sidenav from "../components/sideNav";
import { ToastContainer, toast } from "react-toastify";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ViewUpcomingNotifications = () => {
  const [reminders, setReminders] = useState([]);
  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(1);

  const navigate = useNavigate();

  const fetchReminders = async () => {
    try {
      const loggedUser = JSON.parse(sessionStorage.getItem("loggedUser") || "{}");
      const userId = loggedUser.user_Id;

      if (!userId) {
        toast.error("User not logged in");
        navigate("/");
        return;
      }

      const response = await axios.get(
        "http://localhost:5057/api/Notification/ViewReminders",
        {
          params: {
            id: userId,
            pageNumber,
            pageSize,
          },
        }
      );

      console.log("Upcoming Notifications API Response:", response.data);

      setReminders(response.data?.data || []);
      setTotalPages(response.data?.totalPages || 1);

    } catch (error) {
      console.error("Fetch Error:", error);
      toast.error("Failed to fetch upcoming notifications");
      setReminders([]);
    }
  };

  useEffect(() => {
    fetchReminders();
  }, [pageNumber]);

  const handlePrev = () => {
    if (pageNumber > 1) setPageNumber((prev) => prev - 1);
  };

  const handleNext = () => {
    if (pageNumber < totalPages) setPageNumber((prev) => prev + 1);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <Header />

      <div style={{ display: "flex" }}>
        <Sidenav nav={"/upcoming-notifications"} />

        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "20px",
            padding: "20px",
          }}
        >
          <h2>Upcoming Notifications</h2>

          <TableContainer component={Paper} sx={{ maxWidth: 900 }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell><strong>User Id</strong></TableCell>
                  <TableCell><strong>Booking Id</strong></TableCell>
                  <TableCell><strong>Content</strong></TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {reminders.length > 0 ? (
                  reminders.map((item) => (
                    <TableRow key={item.notification_Id}>
                      <TableCell>{item.user_Id}</TableCell>
                      <TableCell>{item.booking_Id}</TableCell>
                      <TableCell>{item.content}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={3} align="center">
                      No upcoming notifications found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>

            </Table>
          </TableContainer>

          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <Button
              variant="contained"
              disabled={pageNumber === 1}
              onClick={handlePrev}
            >
              Previous
            </Button>

            <span>
              Page {pageNumber} of {totalPages}
            </span>

            <Button
              variant="contained"
              disabled={pageNumber >= totalPages}
              onClick={handleNext}
            >
              Next
            </Button>
          </div>
        </div>
      </div>

      <ToastContainer />
    </div>
  );
};

export default ViewUpcomingNotifications;