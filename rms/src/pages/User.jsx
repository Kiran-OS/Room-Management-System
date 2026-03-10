import Header from "../components/Header";
import Sidenav from "../components/sideNav";
import Cards from "../components/Cards";
import { toast,ToastContainer } from "react-toastify";


const User = ()=>{
    
    return(
    <>
           <div style={{display:"flex",flexDirection:"column"}}>
                <Header/>
                <div style={{display:"flex"}}>
                    <Sidenav nav={"/booking"} />

                    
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
                            <Cards title="Create User"nav="/adduser" />
                            <Cards title="View User List" nav="/viewuser" />
                        </div>

                        <div style={{ display: "flex", flexDirection: "column", gap: "20px",paddingTop:"100px" }}>
                            <Cards title="Edit User" nav="/edituser" />
                            <Cards title="Delete User" nav="/deactivateuser" />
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
                
            </div>

            
    </>
    )
}

export default User;