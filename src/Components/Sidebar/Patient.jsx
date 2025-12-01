import React, { useEffect, useState } from "react";
import axios from "axios";
import Dashboard from "../../Pages/Dashboard/Dashboard";

const API = "https://appoinment-system-backend-1.onrender.com/api/patient"; // Adjust API endpoint

export default function Patient() {
  const [patients, setPatients] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  const initialForm = {
    name: "",
    email: "",
    phone: "",
    gender: "",
    age: "",
    address: "",
  };
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});

  // ----------------------------
  // Load patients from API
  // ----------------------------
  const loadPatients = async () => {
    try {
      const res = await axios.get(`${API}/all`);
      setPatients(res.data); // adjust if your backend wraps in res.data.data
    } catch (err) {
      console.error("Error loading patients:", err);
    }
  };

  useEffect(() => {
    loadPatients();
  }, []);

  // ----------------------------
  // Open Modal
  // ----------------------------
  const openAddModal = () => {
    setShowModal(true);
    setIsEditing(false);
    setFormData(initialForm);
    setErrors({});
  };

  const openEditModal = (patient) => {
    setShowModal(true);
    setIsEditing(true);
    setEditId(patient._id);
    setFormData(patient);
    setErrors({});
  };

  const closeModal = () => {
    setShowModal(false);
    setFormData(initialForm);
  };

  // ----------------------------
  // Handle input
  // ----------------------------
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ----------------------------
  // Validation
  // ----------------------------
  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Patient name is required.";
    if (!formData.email.trim()) newErrors.email = "Email is required.";
    else if (!/^\S+@\S+\.\S+$/.test(formData.email))
      newErrors.email = "Enter a valid email.";
    if (!formData.phone.trim()) newErrors.phone = "Phone number required.";
    else if (!/^[0-9]{10}$/.test(formData.phone))
      newErrors.phone = "Phone must be 10 digits.";
    if (!formData.gender) newErrors.gender = "Select gender.";
    if (!formData.age) newErrors.age = "Age is required.";
    return newErrors;
  };

  // ----------------------------
  // Submit Form
  // ----------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    const valErrors = validate();
    setErrors(valErrors);
    if (Object.keys(valErrors).length > 0) return;

    try {
      if (isEditing) {
        await axios.put(`${API}/update/${editId}`, formData);
      } else {
        await axios.post(`${API}/add`, formData);
      }
      loadPatients();
      closeModal();
    } catch (err) {
      console.error("Error saving patient:", err);
    }
  };

  // ----------------------------
  // Delete Patient
  // ----------------------------
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this patient?")) return;
    try {
      await axios.delete(`${API}/delete/${id}`);
      loadPatients();
    } catch (err) {
      console.error("Error deleting patient:", err);
    }
  };

  return (
    <Dashboard>
      <div className="p-4 sm:p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-semibold">Patients</h1>
          <button
            onClick={openAddModal}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Add Patient
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto bg-white rounded-xl shadow">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-2 border">Name</th>
                <th className="p-2 border">Email</th>
                <th className="p-2 border">Phone</th>
                <th className="p-2 border">Gender</th>
                <th className="p-2 border">Age</th>
                <th className="p-2 border hidden sm:table-cell">Address</th>
                <th className="p-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {patients.length === 0 ? (
                <tr>
                  <td colSpan="7" className="p-4 text-center text-gray-500">
                    No patients found.
                  </td>
                </tr>
              ) : (
                patients.map((patient) => (
                  <tr key={patient._id} className="odd:bg-white even:bg-gray-50">
                    <td className="p-2 border">{patient.name}</td>
                    <td className="p-2 border">{patient.email}</td>
                    <td className="p-2 border">{patient.phone}</td>
                    <td className="p-2 border">{patient.gender}</td>
                    <td className="p-2 border">{patient.age}</td>
                    <td className="p-2 border hidden sm:table-cell">{patient.address}</td>
                    <td className="p-2 border flex gap-2">
                      <button
                        onClick={() => openEditModal(patient)}
                        className="px-2 py-1 bg-green-600 text-white rounded text-xs hover:bg-green-500"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(patient._id)}
                        className="px-2 py-1 bg-blue-600 text-white rounded text-xs hover:bg-red-500"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Modal */}
        {showModal && (
          <div
            className="fixed inset-0 bg-blue-600 bg-opacity-40 flex justify-center items-center z-50 p-4"
            onClick={closeModal}
          >
            <div
              className="bg-white w-full max-w-xl rounded-xl shadow-xl p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">
                  {isEditing ? "Edit Patient" : "Add Patient"}
                </h2>
                <button onClick={closeModal} className="text-gray-500">
                  ✕
                </button>
              </div>

              <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="sm:col-span-2">
                  <label className="block font-medium mb-1">Patient Name</label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full border px-3 py-2 rounded-lg ${
                      errors.name ? "border-blue-600" : "border-gray-300"
                    }`}
                  />
                  {errors.name && <p className="text-blue-600 text-sm">{errors.name}</p>}
                </div>

                {/* Email */}
                <div>
                  <label className="block font-medium mb-1">Email</label>
                  <input
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full border px-3 py-2 rounded-lg ${
                      errors.email ? "border-blue-600" : "border-gray-300"
                    }`}
                  />
                  {errors.email && <p className="text-blue-600 text-sm">{errors.email}</p>}
                </div>

                {/* Phone */}
                <div>
                  <label className="block font-medium mb-1">Phone</label>
                  <input
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full border px-3 py-2 rounded-lg ${
                      errors.phone ? "border-blue-600" : "border-gray-300"
                    }`}
                  />
                  {errors.phone && <p className="text-blue-600 text-sm">{errors.phone}</p>}
                </div>

                {/* Gender */}
                <div>
                  <label className="block font-medium mb-1">Gender</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className={`w-full border px-3 py-2 rounded-lg ${
                      errors.gender ? "border-blue-600" : "border-gray-300"
                    }`}
                  >
                    <option value="">Select</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                  {errors.gender && <p className="text-blue-600 text-sm">{errors.gender}</p>}
                </div>

                {/* Age */}
                <div>
                  <label className="block font-medium mb-1">Age</label>
                  <input
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    type="number"
                    className={`w-full border px-3 py-2 rounded-lg ${
                      errors.age ? "border-blue-600" : "border-gray-300"
                    }`}
                  />
                  {errors.age && <p className="text-blue-600 text-sm">{errors.age}</p>}
                </div>

                {/* Address */}
                <div className="sm:col-span-2">
                  <label className="block font-medium mb-1">Address</label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full border px-3 py-2 h-20 rounded-lg border-gray-300"
                  />
                </div>

                {/* Buttons */}
                <div className="sm:col-span-2 flex justify-end gap-4 mt-2">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-4 py-2 bg-gray-200 rounded-lg"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    {isEditing ? "Update Patient" : "Save Patient"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </Dashboard>
  );
}
