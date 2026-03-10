import Header from "../components/Header";
import Sidenav from "../components/sideNav";
import Cards from "../components/Cards";
import SideEmployee from "../components/SideEmployee";
import { toast,ToastContainer } from "react-toastify";



const Booking = ()=>{

    // 1. Get user data from sessionStorage
  const sessionData = sessionStorage.getItem("loggedUser");
  const userData = sessionData ? JSON.parse(sessionData) : null;
  
  // 2. Check if the role is 'Admin'
  const isAdmin = userData?.role?.toLowerCase() === "admin";

    const handleClick = (name) => {
    toast.success(`${name} clicked!`);
  };
    
    return(
    <>
           <div style={{display:"flex",flexDirection:"column"}}>
                <Header/>
                {isAdmin?(
                        <div style={{display:"flex"}}>
                            <Sidenav nav={"/booking"}/>

                            
                            <div
                                style={{
                                    width: "100%",
                                    margin: "20px",
                                    display: "grid",
                                    gridTemplateColumns: "1fr 1fr",
                                    gap: "40px",
                                    justifyItems: "center"
                                    
                                }}
                                >
                                <div style={{ display: "flex", flexDirection: "column", gap: "20px",paddingTop:"100px" }}>
                                    <Cards title="View Available Rooms" nav="/availablerooms" />
                                    <Cards title="View upcoming bookings" nav="/upcomingbooking" />
                                    <Cards title="Cancel Bookings" nav="/cancelbooking" />
                                </div>

                                <div style={{ display: "flex", flexDirection: "column", gap: "20px",paddingTop:"100px" }}>
                                    <Cards title="Book Room" nav="/createbooking" />  
                                    <Cards title="View booking history" nav="/bookinghistory" />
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
                ):(
                    <div style={{display:"flex"}}>
                    <SideEmployee nav={"/booking"}/>

                    
                        <div
                            style={{
                                width: "100%",
                                margin: "20px",
                                display: "grid",
                                gridTemplateColumns: "1fr 1fr",
                                gap: "40px",
                                justifyItems: "center"
                                
                            }}
                            >
                            <div style={{ display: "flex", flexDirection: "column", gap: "20px",paddingTop:"100px" }}>
                                <Cards title="View Available Rooms" nav="/availablerooms" />
                                <Cards title="View upcoming bookings" nav="/upcomingbooking" />
                                <Cards title="Cancel Bookings" nav="/cancelbooking" />
                            </div>

                            <div style={{ display: "flex", flexDirection: "column", gap: "20px",paddingTop:"100px" }}>
                                <Cards title="Book Room" nav="/createbooking"/>
                                <Cards title="View booking history" nav="/bookinghistory" />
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
                )}
                
                
            </div>

            
    </>
    )
}

export default Booking;