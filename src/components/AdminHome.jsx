import { useNavigate } from "react-router-dom";
import "./Admin.css";

function AdminHome() {
  const navigate = useNavigate();

  return (
    <div className="admin-container">
      <h1>Admin Dashboard 🛠️</h1>

      <div className="admin-cards">
        <div className="admin-card" onClick={() => navigate("/admin/add-movie")}>
          <h3>Add Movie</h3>
          <p>Add new movies to the database</p>
        </div>
        <div className="admin-card" onClick={() => navigate("/admin/manage-shows")}>
          <h3>Manage Shows</h3>
          <p>Edit or delete existing shows</p>
        </div>
        <div className="admin-card" onClick={() => navigate("/admin/bookings")}>
          <h3>View Bookings</h3>
          <p>Check all user bookings</p>
        </div>
      </div>
    </div>
  );
}

export default AdminHome;
