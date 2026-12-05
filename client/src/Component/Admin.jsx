import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
  FiHome,
  FiUsers,
  FiHeart,
  FiGift,
  FiMessageSquare,
  FiLogOut,
  FiMenu,
  FiRefreshCw
} from "react-icons/fi";

import {
  adminLogout,
  getDashboard,
  getMembers,
  getVolunteers,
  getDonations,
  getComplaints,
  updateDonationStatus,
  updateComplaintStatus,
  editMember,
  deleteMember,
  editVolunteer,
  deleteVolunteer,
  editDonation,
  deleteDonation
} from "../Server/Api";

// import "./Admin.css";

const Admin = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [section, setSection] = useState("dashboard");
  const [stats, setStats] = useState({});
  const [members, setMembers] = useState([]);
  const [volunteers, setVolunteers] = useState([]);
  const [donations, setDonations] = useState([]);
  const [complaints, setComplaints] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const [editingItem, setEditingItem] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const path = location.pathname.split("/")[2];
    setSection(path || "dashboard");
  }, [location.pathname]);

  const loadData = async () => {
    setLoading(true);
    setError("");

    try {
      const results = await Promise.all([
        getDashboard(),
        getMembers(),
        getVolunteers(),
        getDonations(),
        getComplaints()
      ]);

      setStats(results[0].data);
      setMembers(results[1].data);
      setVolunteers(results[2].data);
      setDonations(results[3].data);
      setComplaints(results[4].data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load dashboard data."
      );

      if (err.response?.status === 401 || err.response?.status === 403) {
        navigate("/admin/login");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    // loadData is intentionally called when the Admin component mounts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLogout = async () => {
    try {
      await adminLogout();
      navigate("/admin/login");
    } catch (err) {
      setError(err.response?.data?.message || "Logout failed. Please try again.");
    }
  };

  const changeDonationStatus = async (id, status) => {
    try {
      await updateDonationStatus(id, status);
      setDonations((previous) =>
        previous.map((item) => item._id === id ? { ...item, status } : item)
      );
    } catch (err) {
      alert(err.response?.data?.message || "Could not update donation status.");
    }
  };

  const changeComplaintStatus = async (id, status) => {
    try {
      await updateComplaintStatus(id, status);
      setComplaints((previous) =>
        previous.map((item) => item._id === id ? { ...item, status } : item)
      );
    } catch (err) {
      alert(err.response?.data?.message || "Could not update message status.");
    }
  };

  const openEditForm = (type, item) => {
    setEditingItem({ type, id: item._id });
    setEditForm({ ...item });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm((previous) => ({ ...previous, [name]: value }));
  };

  const saveEdit = async (e) => {
    e.preventDefault();
    if (!editingItem) return;

    setSaving(true);
    try {
      const { type, id } = editingItem;
      let response;

      if (type === "donation") {
        const payload = {
          name: editForm.name,
          phone: editForm.phone,
          foodType: editForm.foodType,
          quantity: editForm.quantity,
          pickupLocation: editForm.pickupLocation
        };
        response = await editDonation(id, payload);
        const updated = response.data.data;
        setDonations((previous) => previous.map((item) => item._id === id ? updated : item));
      } else if (type === "member") {
        const payload = {
          fullName: editForm.fullName,
          email: editForm.email,
          phone: editForm.phone,
          city: editForm.city,
          membershipType: editForm.membershipType
        };
        response = await editMember(id, payload);
        const updated = response.data.data;
        setMembers((previous) => previous.map((item) => item._id === id ? updated : item));
      } else if (type === "volunteer") {
        const payload = {
          fullName: editForm.fullName,
          email: editForm.email,
          phone: editForm.phone,
          city: editForm.city,
          availability: editForm.availability,
          motivation: editForm.motivation
        };
        response = await editVolunteer(id, payload);
        const updated = response.data.data;
        setVolunteers((previous) => previous.map((item) => item._id === id ? updated : item));
      }

      setEditingItem(null);
      setEditForm({});
      alert("Information updated successfully!");
    } catch (err) {
      alert(err.response?.data?.message || "Update failed. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (type, id) => {
    const confirmed = window.confirm("Are you sure you want to permanently delete this record?");
    if (!confirmed) return;

    try {
      if (type === "donation") {
        await deleteDonation(id);
        setDonations((previous) => previous.filter((item) => item._id !== id));
        setStats((previous) => ({ ...previous, donations: Math.max(0, (previous.donations || 0) - 1) }));
      } else if (type === "member") {
        await deleteMember(id);
        setMembers((previous) => previous.filter((item) => item._id !== id));
        setStats((previous) => ({ ...previous, members: Math.max(0, (previous.members || 0) - 1) }));
      } else if (type === "volunteer") {
        await deleteVolunteer(id);
        setVolunteers((previous) => previous.filter((item) => item._id !== id));
        setStats((previous) => ({ ...previous, volunteers: Math.max(0, (previous.volunteers || 0) - 1) }));
      }

      alert("Record deleted successfully!");
    } catch (err) {
      alert(err.response?.data?.message || "Delete failed. Please try again.");
    }
  };

  const menuItems = [
    { name: "Dashboard", path: "dashboard", icon: <FiHome /> },
    { name: "Donations", path: "donations", icon: <FiGift /> },
    { name: "Members", path: "members", icon: <FiUsers /> },
    { name: "Volunteers", path: "volunteers", icon: <FiHeart /> },
    { name: "Messages", path: "complaints", icon: <FiMessageSquare /> }
  ];

  const pageTitle = menuItems.find((item) => item.path === section)?.name || "Dashboard";

  const formatDate = (date) => {
    if (!date) return "—";
    return new Date(date).toLocaleDateString("en-IN");
  };

  const renderStatus = (status) => (
    <span className={`status-badge ${(status || "Pending").toLowerCase()}`}>
      {status || "Pending"}
    </span>
  );

  const renderDashboard = () => (
    <>
      <div className="admin-welcome">
        <div>
          <h2>Welcome to Nourish Earth!</h2>
          <p>Here's what's happening with your organisation.</p>
        </div>
        <button className="refresh-btn" onClick={loadData}>
          <FiRefreshCw /> Refresh
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon green"><FiGift /></div>
          <div><p>Total Donations</p><h2>{stats.donations ?? 0}</h2></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon blue"><FiUsers /></div>
          <div><p>Total Members</p><h2>{stats.members ?? 0}</h2></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon orange"><FiHeart /></div>
          <div><p>Total Volunteers</p><h2>{stats.volunteers ?? 0}</h2></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon purple"><FiMessageSquare /></div>
          <div><p>Total Messages</p><h2>{stats.complaints ?? 0}</h2></div>
        </div>
      </div>

      <div className="admin-panel">
        <h3>Recent Donations</h3>
        {donations.length === 0 ? (
          <p className="empty-message">No donations available yet.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead><tr><th>Donor</th><th>Food Type</th><th>Quantity</th><th>Date</th><th>Status</th></tr></thead>
              <tbody>
                {donations.slice(0, 5).map((item) => (
                  <tr key={item._id}>
                    <td>{item.name}</td><td>{item.foodType}</td><td>{item.quantity}</td>
                    <td>{formatDate(item.createdAt)}</td><td>{renderStatus(item.status)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );

  const renderDonations = () => (
    <div className="admin-panel">
      <h3>Food Donations</h3>
      {donations.length === 0 ? <p className="empty-message">No donations found.</p> : (
        <div className="table-wrapper">
          <table>
            <thead><tr><th>Donor</th><th>Phone</th><th>Food</th><th>Quantity</th><th>Pickup Location</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {donations.map((item) => (
                <tr key={item._id}>
                  <td>{item.name}</td><td>{item.phone}</td><td>{item.foodType}</td><td>{item.quantity}</td>
                  <td>{item.pickupLocation}</td><td>{formatDate(item.createdAt)}</td>
                  <td>
                    <select value={item.status || "Pending"} onChange={(e) => changeDonationStatus(item._id, e.target.value)}>
                      <option>Pending</option><option>Accepted</option><option>Completed</option>
                    </select>
                  </td>
                  <td><div className="action-buttons">
                    <button type="button" className="edit-btn" onClick={() => openEditForm("donation", item)}>Edit</button>
                    <button type="button" className="delete-btn" onClick={() => handleDelete("donation", item._id)}>Delete</button>
                  </div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );

  const renderMembers = () => (
    <div className="admin-panel">
      <h3>Registered Members</h3>
      {members.length === 0 ? <p className="empty-message">No members registered yet.</p> : (
        <div className="table-wrapper">
          <table>
            <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>City</th><th>Membership</th><th>Joined</th><th>Actions</th></tr></thead>
            <tbody>
              {members.map((item) => (
                <tr key={item._id}>
                  <td>{item.fullName}</td><td>{item.email}</td><td>{item.phone}</td><td>{item.city}</td>
                  <td>{item.membershipType}</td><td>{formatDate(item.createdAt)}</td>
                  <td><div className="action-buttons">
                    <button type="button" className="edit-btn" onClick={() => openEditForm("member", item)}>Edit</button>
                    <button type="button" className="delete-btn" onClick={() => handleDelete("member", item._id)}>Delete</button>
                  </div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );

  const renderVolunteers = () => (
    <div className="admin-panel">
      <h3>Registered Volunteers</h3>
      {volunteers.length === 0 ? <p className="empty-message">No volunteers registered yet.</p> : (
        <div className="table-wrapper">
          <table>
            <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>City</th><th>Availability</th><th>Motivation</th><th>Actions</th></tr></thead>
            <tbody>
              {volunteers.map((item) => (
                <tr key={item._id}>
                  <td>{item.fullName}</td><td>{item.email}</td><td>{item.phone}</td><td>{item.city}</td>
                  <td>{item.availability}</td><td>{item.motivation || "—"}</td>
                  <td><div className="action-buttons">
                    <button type="button" className="edit-btn" onClick={() => openEditForm("volunteer", item)}>Edit</button>
                    <button type="button" className="delete-btn" onClick={() => handleDelete("volunteer", item._id)}>Delete</button>
                  </div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );

  const renderComplaints = () => (
    <div className="admin-panel">
      <h3>Contact Messages</h3>
      {complaints.length === 0 ? <p className="empty-message">No messages found.</p> : (
        <div className="table-wrapper">
          <table>
            <thead><tr><th>Name</th><th>Email</th><th>Subject</th><th>Message</th><th>Date</th><th>Status</th></tr></thead>
            <tbody>
              {complaints.map((item) => (
                <tr key={item._id}>
                  <td>{item.name}</td><td>{item.email}</td><td>{item.subject}</td><td>{item.message}</td>
                  <td>{formatDate(item.createdAt)}</td>
                  <td>
                    <select value={item.status || "Pending"} onChange={(e) => changeComplaintStatus(item._id, e.target.value)}>
                      <option>Pending</option><option>Resolved</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );

  return (
    <div className="admin-layout">
      {editingItem && (
        <div className="edit-modal-overlay" onMouseDown={(e) => {
          if (e.target === e.currentTarget && !saving) {
            setEditingItem(null);
            setEditForm({});
          }
        }}>
          <div className="edit-modal" role="dialog" aria-modal="true" aria-labelledby="edit-modal-title">
            <h2 id="edit-modal-title">Edit {editingItem.type}</h2>
            <form onSubmit={saveEdit}>
              {editingItem.type === "donation" && <>
                <div className="edit-field"><label htmlFor="edit-name">Donor Name</label><input id="edit-name" name="name" value={editForm.name || ""} onChange={handleEditChange} required /></div>
                <div className="edit-field"><label htmlFor="edit-phone">Phone</label><input id="edit-phone" name="phone" value={editForm.phone || ""} onChange={handleEditChange} required /></div>
                <div className="edit-field"><label htmlFor="edit-foodType">Food Type</label><input id="edit-foodType" name="foodType" value={editForm.foodType || ""} onChange={handleEditChange} required /></div>
                <div className="edit-field"><label htmlFor="edit-quantity">Quantity</label><input id="edit-quantity" name="quantity" value={editForm.quantity || ""} onChange={handleEditChange} required /></div>
                <div className="edit-field"><label htmlFor="edit-pickupLocation">Pickup Location</label><input id="edit-pickupLocation" name="pickupLocation" value={editForm.pickupLocation || ""} onChange={handleEditChange} required /></div>
              </>}

              {editingItem.type === "member" && <>
                <div className="edit-field"><label htmlFor="edit-fullName">Full Name</label><input id="edit-fullName" name="fullName" value={editForm.fullName || ""} onChange={handleEditChange} required /></div>
                <div className="edit-field"><label htmlFor="edit-email">Email</label><input id="edit-email" name="email" type="email" value={editForm.email || ""} onChange={handleEditChange} required /></div>
                <div className="edit-field"><label htmlFor="edit-member-phone">Phone</label><input id="edit-member-phone" name="phone" value={editForm.phone || ""} onChange={handleEditChange} required /></div>
                <div className="edit-field"><label htmlFor="edit-member-city">City</label><input id="edit-member-city" name="city" value={editForm.city || ""} onChange={handleEditChange} /></div>
                <div className="edit-field"><label htmlFor="edit-membershipType">Membership Type</label><select id="edit-membershipType" name="membershipType" value={editForm.membershipType || "Monthly"} onChange={handleEditChange}><option value="Monthly">Monthly</option><option value="Yearly">Yearly</option></select></div>
              </>}

              {editingItem.type === "volunteer" && <>
                <div className="edit-field"><label htmlFor="edit-volunteer-name">Full Name</label><input id="edit-volunteer-name" name="fullName" value={editForm.fullName || ""} onChange={handleEditChange} required /></div>
                <div className="edit-field"><label htmlFor="edit-volunteer-email">Email</label><input id="edit-volunteer-email" name="email" type="email" value={editForm.email || ""} onChange={handleEditChange} required /></div>
                <div className="edit-field"><label htmlFor="edit-volunteer-phone">Phone</label><input id="edit-volunteer-phone" name="phone" value={editForm.phone || ""} onChange={handleEditChange} required /></div>
                <div className="edit-field"><label htmlFor="edit-volunteer-city">City</label><input id="edit-volunteer-city" name="city" value={editForm.city || ""} onChange={handleEditChange} /></div>
                <div className="edit-field"><label htmlFor="edit-availability">Availability</label><select id="edit-availability" name="availability" value={editForm.availability || "Weekends"} onChange={handleEditChange}><option value="Weekends">Weekends</option><option value="Weekdays">Weekdays</option><option value="Flexible">Flexible</option></select></div>
                <div className="edit-field"><label htmlFor="edit-motivation">Motivation</label><textarea id="edit-motivation" name="motivation" value={editForm.motivation || ""} onChange={handleEditChange} rows="3" /></div>
              </>}

              <div className="edit-modal-actions">
                <button type="submit" className="save-edit-btn" disabled={saving}>{saving ? "Saving..." : "Save Changes"}</button>
                <button type="button" className="cancel-edit-btn" disabled={saving} onClick={() => { setEditingItem(null); setEditForm({}); }}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <aside className={`admin-sidebar ${menuOpen ? "show" : ""}`}>
        <div className="admin-brand"><h2>Nourish Earth</h2><span>ADMIN PANEL</span></div>
        <nav>
          {menuItems.map((item) => (
            <button key={item.path} className={section === item.path ? "active" : ""} onClick={() => {
              navigate(item.path === "dashboard" ? "/admin" : `/admin/${item.path}`);
              setMenuOpen(false);
            }}>
              {item.icon}{item.name}
            </button>
          ))}
        </nav>
        <button className="logout-btn" onClick={handleLogout}><FiLogOut /> Logout</button>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}><FiMenu /></button>
          <h2>{pageTitle}</h2>
          <span>Administrator</span>
        </header>

        <div className="admin-content">
          {error && <div className="admin-error">{error}</div>}
          {loading ? <p className="loading-message">Loading dashboard...</p> : (
            <>
              {section === "dashboard" && renderDashboard()}
              {section === "donations" && renderDonations()}
              {section === "members" && renderMembers()}
              {section === "volunteers" && renderVolunteers()}
              {section === "complaints" && renderComplaints()}
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default Admin;
