import Header from "../components/Header";
import Sidenav from "../components/sideNav";
import SideEmployee from "../components/SideEmployee";
import Cards from "../components/Cards";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Notification = () => {

  const sessionData = sessionStorage.getItem("loggedUser");
  const userData = sessionData ? JSON.parse(sessionData) : null;


  const isAdmin = userData?.role?.toLowerCase() === "admin";

  const handleClick = (name) => {
    toast.success(`${name} clicked!`);
  };

  return (
    <>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <Header />

        {isAdmin ? (
          /* --- ADMIN VIEW --- */
          <div style={{ display: "flex" }}>
            <Sidenav nav={"/booking"} />
            <div
              style={{
                width: "100%",
                margin: "20px",
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "40px",
                justifyItems: "center",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "20px", paddingTop: "100px" }}>
                <Cards title="View Notification" nav="/viewnotification" />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "20px", paddingTop: "100px" }}>
                <Cards title="Upcoming" nav="/viewupcoming" />
              </div>
            </div>
          </div>
        ) : (
          /* --- EMPLOYEE VIEW --- */
          <div style={{ display: "flex" }}>
            <SideEmployee nav={"/booking"} />
            <div
              style={{
                width: "100%",
                margin: "20px",
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "40px",
                justifyItems: "center",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "20px", paddingTop: "100px" }}>
                <Cards title="View Notification" nav="/viewnotification" />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "20px", paddingTop: "100px" }}>
                <Cards title="Upcoming" nav="/viewupcoming" />
              </div>
            </div>
          </div>
        )}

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
    </>
  );
};

export default Notification;