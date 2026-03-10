import React from "react"
import Designer from "../assets/Designer.png";
import Profile from "../assets/Profile.png"

const Header = () => {
    const user = JSON.parse(sessionStorage.getItem("loggedUser") || "{}");
    
    return (
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",width:"100%",background:'teal',height:'100px',borderBottom:" solid black"}}>
            <img src={Designer} alt="Room logo" style={{ height: '70px',alignItems:"center" }}/>

            <nav style={{display:"flex",alignItems:'center',fontFamily:"sans-serif",fontWeight:"bolder",fontSize:"20px",paddingLeft:"140px",color:"oklch(96.7% 0.003 264.542)",justifyContent:"center"}}>Room Management System</nav>

            <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "12px", width: "fit-content"}}>
                <div style={{ display: "flex", flexDirection: "column", color: "oklch(96.7% 0.003 264.542)", gap: "2px", textAlign: "right", fontFamily: "sans-serif" }}>
                    <div style={{ fontSize: '12px', fontWeight: 'bold', lineHeight: '1' }}>{user.name}</div>
                </div>
                <img src={Profile} alt="Profile" style={{ height: '40px', width: '40px' }} />
            </div>
        </div>
    );
}

export default Header;