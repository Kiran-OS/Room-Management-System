import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Sidenav from "../components/sideNav";
import { ToastContainer, toast } from "react-toastify";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Deactivateuser = () => {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  const fetchUsers = async () => {
    try {

      const res = await axios.get(
        "http://localhost:5057/api/User/GetAll?pageNumber=1&pageSize=100"
      );
      const dataArray = res.data?.Data || res.data?.data || (Array.isArray(res.data) ? res.data : []);
      const activeUsers = dataArray.filter(user => {
        const isDeleted = user.IsDeleted ?? user.isDeleted;
        return isDeleted === false || isDeleted === undefined;
      });
      setUsers(activeUsers);
    } catch (error) {
      toast.error("Failed to fetch users");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />
      <div style={{ display: "flex", flex: 1 }}>
        <Sidenav nav={"/user"} />
        <div style={{ width: "100%", padding: "40px" }}>
          <h2>User List</h2>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#f2f2f2" }}>
                <th style={{ padding: "10px", textAlign: "left" }}>Name</th>
                <th style={{ padding: "10px", textAlign: "left" }}>Role</th>
                <th style={{ padding: "10px", textAlign: "left" }}>Phone</th>
                <th style={{ padding: "10px", textAlign: "left" }}>Address</th>
                <th style={{ padding: "10px", textAlign: "left" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {users.length > 0 ? (
                users.map((user, index) => (
                  <tr key={user.User_Id || user.user_Id || index} style={{ borderBottom: "1px solid #ddd" }}>
                    <td style={{ padding: "10px" }}>{user.Name || user.name}</td>
                    <td style={{ padding: "10px" }}>{user.Role || user.role}</td>
                    <td style={{ padding: "10px" }}>{user.Phone || user.phone}</td>
                    <td style={{ padding: "10px" }}>{user.Address || user.address}</td>
                    <td style={{ padding: "10px" }}>
                      <button
                        style={{
                          background: "#009688",
                          color: "white",
                          border: "none",
                          padding: "6px 12px",
                          borderRadius: "5px",
                          cursor: "pointer"
                        }}
                        onClick={async () => {
                          try {
                            const loggedUserData = sessionStorage.getItem("loggedUser");
                            if (!loggedUserData) {
                              toast.error("Admin session not found.");
                              return;
                            }

                            const loggedUser = JSON.parse(loggedUserData);
                            const adminUserId = loggedUser.User_Id || loggedUser.user_Id;
                            const userIdToDelete = user.User_Id || user.user_Id;


                            const res = await axios.delete(
                            `http://localhost:5057/api/User/Delete/${userIdToDelete}`, 
                            { params: { user_id: adminUserId } }
                            );

                            

                            if (res.status === 200) {
                              toast.success(`${user.Name || user.name} deactivated`);
                              setUsers(prev => prev.filter(u => (u.User_Id || u.user_Id) !== userIdToDelete));
                            }
                          } catch (error) {
                            toast.error("Error 404: Route not found on server.");
                          }
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} align="center" style={{ padding: "20px" }}>No active users found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default Deactivateuser;