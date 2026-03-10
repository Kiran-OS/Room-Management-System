import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Booking from "./pages/Booking";
import User from "./pages/User";
import Room from "./pages/Room";
import AddRoom from "./pages/AddRoom";
import Notification from "./pages/Notification";
import ViewRoom from "./pages/ViewRooms";
import ViewAvailableRooms from "./pages/ViewAvailableRooms";
import ViewBookingHistory from "./pages/ViewBookingHistory";
import ViewUpcomingBookings from "./pages/ViewUpcomingBookings";
import AddUser from "./pages/AddUser";
import ViewUsers from "./pages/ViewUser";
import EditRoom from "./pages/EditRoom";
import DeletRoom from "./pages/DeleteRoom";
import CancelBooking from "./pages/CancelBooking";
import AddBooking from "./pages/AddBooking";
import ViewNotification from "./pages/ViewNotifications";
import ViewUpcomingNotifications from "./pages/ViewUpcoming";
import EditUsers from "./pages/EditUser";
import EditUserForm from "./pages/EditUserForm";
import EditRoomForm from "./pages/EditRoomForm";
import Deactivateuser from "./pages/DeactivateUser";


function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        {/* Bookings */}
        <Route path="/booking" element={<Booking />} />
        <Route path="/createbooking" element={<AddBooking />} />
        <Route path="/availablerooms" element={<ViewAvailableRooms />} />
        <Route path="/bookinghistory" element={<ViewBookingHistory />} />
        <Route path="/upcomingbooking" element={<ViewUpcomingBookings />} />
        <Route path="/cancelbooking" element={<CancelBooking />} />


        {/* User */}
        <Route path="/user" element={<User/>} />
        <Route path="/adduser" element={<AddUser/>} />
        <Route path="/edituser" element={<EditUsers/>} />
        <Route path="/edituserform/:id"element={<EditUserForm/>} />
        <Route path="/viewuser" element={<ViewUsers/>} />
        <Route path="/deactivateuser" element={<Deactivateuser/>} />
        

        {/* Rooms */}
        <Route path="/room" element={<Room/>}/>
        <Route path="/addroom" element={<AddRoom/>}/>
        <Route path="/editroom" element={<EditRoom />} />
        <Route path="/editroomform/:id" element={<EditRoomForm />} />
        <Route path="/viewroom" element={<ViewRoom/>}/>
        <Route path="/deleteroom" element={<DeletRoom/>}/>
        

        {/* Notification */}
        <Route path="/notification" element={<Notification/>}/>
        <Route path="/viewnotification" element={<ViewNotification/>}/>
        <Route path="/viewupcoming" element={<ViewUpcomingNotifications/>}/>


      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
