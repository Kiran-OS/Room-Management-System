import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Sidenav from "../components/sideNav";
import { ToastContainer, toast } from "react-toastify";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const EditUsers = () => {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  const fetchUsers = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5057/api/User/GetAll?pageNumber=1&pageSize=100"
      );

      const dataArray = res.data?.Data || res.data?.data || [];
      setUsers(dataArray);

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
                <th>Name</th>
                <th>Role</th>
                <th>Phone</th>
                <th>Address</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user, index) => (
                <tr key={user.User_Id || user.user_Id || index}>
                  <td>{user.Name || user.name}</td>
                  <td>{user.Role || user.role}</td>
                  <td>{user.Phone || user.phone}</td>
                  <td>{user.Address || user.address}</td>

                  <td>
                    <button
                      style={{
                        background: "#009688",
                        color: "white",
                        border: "none",
                        padding: "6px 12px",
                        borderRadius: "5px",
                        cursor: "pointer"
                      }}
                      onClick={() =>
                        navigate(`/edituserform/${user.User_Id || user.user_Id}`, {
                          state: { user }
                        })
                      }
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ToastContainer />
    </div>
  );
};

export default EditUsers;