import React, { useEffect, useState } from "react";
import axios from "axios";
import Dashboard from "../../Pages/Dashboard/Dashboard";  

const API = "https://appoinment-system-backend-1.onrender.com/api/appointment";

export default function AppointmentPage() {
  const [appointments, setAppointments] = useState([]);
  const [form, setForm] = useState({
    patientName: "",
    doctor: "",
    date: "",
    time: "",
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  // Load all appointments
  const loadAppointments = async () => {
    try {
      const res = await axios.get(`${API}/all`);
      setAppointments(res.data);
    } catch (err) {
      console.error("Error loading appointments:", err);
    }
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  // Add Appointment
  const addAppointment = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/add`, form);
      loadAppointments();
      resetForm();
    } catch (err) {
      console.error("Error adding appointment:", err);
    }
  };

  // Delete Appointment
  const deleteAppointment = async (id) => {
    try {
      await axios.delete(`${API}/delete/${id}`);
      loadAppointments();
    } catch (err) {
      console.error("Error deleting:", err);
    }
  };

  // Start Editing
  const startEdit = (appt) => {
    setIsEditing(true);
    setEditId(appt._id);
    setForm({
      patientName: appt.patientName,
      doctor: appt.doctor,
      date: appt.date,
      time: appt.time,
    });
  };

  // Update Appointment
  const updateAppointment = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`${API}/update/${editId}`, form);
      loadAppointments();
      resetForm();
    } catch (err) {
      console.error("Error updating:", err);
    }
  };

  // Reset Form
  const resetForm = () => {
    setForm({
      patientName: "",
      doctor: "",
      date: "",
      time: "",
    });
    setIsEditing(false);
    setEditId(null);
  };

  return (
    <Dashboard>
      <div className="p-6 max-w-4xl mx-auto">

        <h1 className="text-2xl font-bold mb-4">
          {isEditing ? "Edit Appointment" : "Add Appointment"}
        </h1>

        {/* FORM */}
        <form
          onSubmit={isEditing ? updateAppointment : addAppointment}
          className="bg-white shadow p-4 rounded grid grid-cols-2 gap-3"
        >
          <input
            type="text"
            placeholder="Patient Name"
            className="border p-2 rounded col-span-2"
            value={form.patientName}
            onChange={(e) => setForm({ ...form, patientName: e.target.value })}
          />

          <input
            type="text"
            placeholder="Doctor Name"
            className="border p-2 rounded col-span-2"
            value={form.doctor}
            onChange={(e) => setForm({ ...form, doctor: e.target.value })}
          />

          <input
            type="date"
            className="border p-2 rounded"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />

          <input
            type="time"
            className="border p-2 rounded"
            value={form.time}
            onChange={(e) => setForm({ ...form, time: e.target.value })}
          />

          <button className="col-span-2 bg-blue-600 text-white py-2 rounded">
            {isEditing ? "Update Appointment" : "Add Appointment"}
          </button>

          {isEditing && (
            <button
              type="button"
              onClick={resetForm}
              className="col-span-2 bg-gray-500 text-white py-2 rounded"
            >
              Cancel
            </button>
          )}
        </form>

        {/* TABLE */}
        <h2 className="text-xl font-bold mt-6 mb-2">Appointments List</h2>

        <table className="w-full border shadow">
          <thead className="bg-gray-200">
            <tr>
              <th className="border p-2">Patient Name</th>
              <th className="border p-2">Doctor</th>
              <th className="border p-2">Date</th>
              <th className="border p-2">Time</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>

          <tbody>
            {appointments.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center p-3 text-gray-500">
                  No Appointments Found
                </td>
              </tr>
            )}

            {appointments.map((appt) => (
              <tr key={appt._id}>
                <td className="border p-2">{appt.patientName}</td>
                <td className="border p-2">{appt.doctor}</td>
                <td className="border p-2">{appt.date}</td>
                <td className="border p-2">{appt.time}</td>

                <td className="border p-2 flex gap-2 justify-center">
                  <button
                    onClick={() => startEdit(appt)}
                    className="bg-green-600 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteAppointment(appt._id)}
                    className="bg-blue-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </Dashboard>
  );
}
