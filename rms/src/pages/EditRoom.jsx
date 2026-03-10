import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Sidenav from "../components/sideNav";
import { ToastContainer, toast } from "react-toastify";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const EditRooms = () => {
  const [rooms, setRooms] = useState([]);
  const navigate = useNavigate();

  const fetchRooms = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5057/api/Room/GetRoom?pageNumber=1&pageSize=100"
      );
      
      const dataArray = res.data?.Data || res.data?.data || [];
      setRooms(dataArray);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch rooms");
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />
      <div style={{ display: "flex", flex: 1 }}>
        <Sidenav nav={"/room"} />
        <div style={{ width: "100%", padding: "40px" }}>
          <h2 style={{ marginBottom: "20px" }}>Rooms List</h2>
          <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
            <thead>
              <tr style={{ background: "#f2f2f2" }}>
                <th style={{ padding: "12px", borderBottom: "2px solid #ddd" }}>Room Name</th>
                <th style={{ padding: "12px", borderBottom: "2px solid #ddd" }}>Capacity</th>
                <th style={{ padding: "12px", borderBottom: "2px solid #ddd" }}>Location</th>
                <th style={{ padding: "12px", borderBottom: "2px solid #ddd" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {rooms.map((room, index) => {
                const roomId = room.Room_Id || room.room_Id;
                return (
                  <tr key={roomId || index}>
                    <td style={{ padding: "12px", borderBottom: "1px solid #eee" }}>
                      {room.RoomName || room.roomName}
                    </td>
                    <td style={{ padding: "12px", borderBottom: "1px solid #eee" }}>
                      {room.capacity || room.Capacity}
                    </td>
                    <td style={{ padding: "12px", borderBottom: "1px solid #eee" }}>
                      {room.Location || room.location}
                    </td>
                    <td style={{ padding: "12px", borderBottom: "1px solid #eee" }}>
                      <button
                        style={{
                          background: "#009688",
                          color: "white",
                          border: "none",
                          padding: "6px 12px",
                          borderRadius: "5px",
                          cursor: "pointer",
                        }}
                        onClick={() =>
                          navigate(`/editroomform/${roomId}`, {
                            state: { room },
                          })
                        }
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {rooms.length === 0 && <p style={{ marginTop: "20px" }}>No rooms available.</p>}
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default EditRooms;