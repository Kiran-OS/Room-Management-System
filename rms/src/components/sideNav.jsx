import Back from "../assets/Back.png"
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Sidenav= ({nav})=>{
    const navigate = useNavigate();
    return(
       <div  style={{
            background: "oklch(55.2% 0.016 285.938)",
            height: "100vh",
            width: "200px",
            display: "flex",
            flexDirection: "column",
           justifyContent: "flex-start", 
            alignItems: "center",    
            top: 0,

        }}>
             <div style={{ marginBottom: "40px", cursor: "pointer" }}>
                <img src={Back} alt="Back" style={{ height: "60px", width: "60px" }} onClick={() => navigate((nav))} />
            </div>
            <div>
                <ul style={{alignItems: "center",display:"flex",flexDirection:"column",gap:"30px",justifyContent:"flex-start",padding:0,margin:0,width:"100%",paddingBottom:"191.5px",paddingTop:"191.5px"}}>
                    <li style={{listStyle:"none"}}><a  onClick={() => navigate("/user")} style={{ color: "white", textDecoration: "none",hover:"pointer",cursor: "pointer" }}>Users</a></li>
                    <li style={{listStyle:"none"}}><a onClick={() => navigate("/room")} style={{ color: "white", textDecoration: "none",cursor: "pointer" }}>Rooms</a></li>
                    <li style={{listStyle:"none"}}><a onClick={() => navigate("/booking")} style={{ color: "white", textDecoration: "none",cursor: "pointer" }}>Booking</a></li>
                    <li style={{listStyle:"none"}}><a onClick={() => navigate("/notification")} style={{ color: "white", textDecoration: "none",cursor: "pointer" }}>Notification</a></li>
                </ul>
            </div>   
        </div>


    )
}
export default Sidenav