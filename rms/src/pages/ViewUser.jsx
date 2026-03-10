import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Sidenav from "../components/sideNav";
import { ToastContainer, toast } from "react-toastify";
import axios from "axios";

const ViewUsers = () => {
  const [users, setUsers] = useState([]);
  const [pageNumber, setPageNumber] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchUsers = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5057/api/User/GetAll?pageNumber=${pageNumber}&pageSize=10`
      );

      console.log("API Response:", res.data);


      const dataArray = res.data?.Data || res.data?.data || [];
      const totalP = res.data?.TotalPages || res.data?.totalPages || 1;

      setUsers(dataArray);
      setTotalPages(totalP);
    } catch (error) {
      console.error("Fetch error:", error);
      toast.error("Failed to fetch users. Is the backend running?");
      setUsers([]);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [pageNumber]);

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />
      <div style={{ display: "flex", flex: 1 }}>
        <Sidenav nav={"/user"} />
        
        <div style={{ width: "100%", padding: "40px", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <h2 style={{ marginBottom: "20px" }}>User Management</h2>

          <div style={{ width: "95%", border: "1px solid #ccc", borderRadius: "8px", overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ backgroundColor: "#f2f2f2", borderBottom: "2px solid #ccc" }}>
                  <th style={{ padding: "12px", textAlign: "left" }}>Name</th>
                  <th style={{ padding: "12px", textAlign: "left" }}>Role</th>
                  <th style={{ padding: "12px", textAlign: "left" }}>Phone</th>
                  <th style={{ padding: "12px", textAlign: "left" }}>Address</th>
                </tr>
              </thead>
              <tbody>
                {users && users.length > 0 ? (
                  users.map((user, index) => (
                    <tr key={user.User_Id || user.user_Id || index} style={{ borderBottom: "1px solid #eee" }}>
                      <td style={{ padding: "12px" }}>{user.Name || user.name || "N/A"}</td>
                      <td style={{ padding: "12px" }}>{user.Role || user.role || "N/A"}</td>
                      <td style={{ padding: "12px" }}>{user.Phone || user.phone || "N/A"}</td>
                      <td style={{ padding: "12px" }}>{user.Address || user.address || "N/A"}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" style={{ padding: "40px", textAlign: "center" }}>
                      No users found. Check the console for API errors.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination Controls */}
          <div style={{ marginTop: "20px", display: "flex", gap: "10px", alignItems: "center" }}>
            <button 
              disabled={pageNumber === 1} 
              onClick={() => setPageNumber(p => p - 1)}
              style={{ padding: "5px 15px", cursor: pageNumber === 1 ? "default" : "pointer" }}
            >
              Prev
            </button>
            <span style={{ fontWeight: "bold" }}>Page {pageNumber} of {totalPages}</span>
            <button 
              disabled={pageNumber >= totalPages} 
              onClick={() => setPageNumber(p => p + 1)}
              style={{ padding: "5px 15px", cursor: pageNumber >= totalPages ? "default" : "pointer" }}
            >
              Next
            </button>
          </div>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default ViewUsers;