
import axios from "axios";

const URL = "http://localhost:8000";

// DONOR
export const addDonor = async (data) => {
  return await axios.post(`${URL}/api/donor/add`, data);
};

// MEMBER
export const addMember = async (data) => {
  return await axios.post(`${URL}/api/member/add`, data);
};

// REGISTER
export const registerUser = async (data) => {
  return await axios.post(`${URL}/register`, data);
};

// LOGIN
export const loginUser = async (data) => {
  return await axios.post(`${URL}/login`, data);
};

// VOLUNTEER
export const addVolunteer = async (data) => {
  return await axios.post(`${URL}/volunteer`, data);
};
  

const ADMIN_URL = "http://localhost:8000/api/admin";

// Admin Login
export const adminLogin = async (data) => {
  return axios.post(`${ADMIN_URL}/login`, data, {
    withCredentials: true
  });
};

// Check Admin Session
export const checkAdmin = async () => {
  return axios.get(`${ADMIN_URL}/me`, {
    withCredentials: true
  });
};

// Admin Logout
export const adminLogout = async () => {
  return axios.post(`${ADMIN_URL}/logout`, {}, {
    withCredentials: true
  });
};

// Dashboard Statistics
export const getDashboard = async () => {
  return axios.get(`${ADMIN_URL}/dashboard`, {
    withCredentials: true
  });
};

// Members
export const getMembers = async () => {
  return axios.get(`${ADMIN_URL}/members`, {
    withCredentials: true
  });
};

// Volunteers
export const getVolunteers = async () => {
  return axios.get(`${ADMIN_URL}/volunteers`, {
    withCredentials: true
  });
};

// Donations
export const getDonations = async () => {
  return axios.get(`${ADMIN_URL}/donations`, {
    withCredentials: true
  });
};

// Complaints
export const getComplaints = async () => {
  return axios.get(`${ADMIN_URL}/complaints`, {
    withCredentials: true
  });
};

// Update Donation Status
export const updateDonationStatus = async (id, status) => {
  return axios.patch(
    `${ADMIN_URL}/donations/${id}/status`,
    { status },
    { withCredentials: true }
  );
};

// Update Complaint Status
export const updateComplaintStatus = async (id, status) => {
  return axios.patch(
    `${ADMIN_URL}/complaints/${id}/status`,
    { status },
    { withCredentials: true }
  );
};

// EDIT MEMBER
export const editMember = async (id, data) => {
  return axios.patch(`${ADMIN_URL}/members/${id}`, data, {
    withCredentials: true
  });
};

// DELETE MEMBER
export const deleteMember = async (id) => {
  return axios.delete(`${ADMIN_URL}/members/${id}`, {
    withCredentials: true
  });
};

// EDIT VOLUNTEER
export const editVolunteer = async (id, data) => {
  return axios.patch(`${ADMIN_URL}/volunteers/${id}`, data, {
    withCredentials: true
  });
};

// DELETE VOLUNTEER
export const deleteVolunteer = async (id) => {
  return axios.delete(`${ADMIN_URL}/volunteers/${id}`, {
    withCredentials: true
  });
};

// EDIT DONATION
export const editDonation = async (id, data) => {
  return axios.patch(`${ADMIN_URL}/donations/${id}`, data, {
    withCredentials: true
  });
};

// DELETE DONATION
export const deleteDonation = async (id) => {
  return axios.delete(`${ADMIN_URL}/donations/${id}`, {
    withCredentials: true
  });
};