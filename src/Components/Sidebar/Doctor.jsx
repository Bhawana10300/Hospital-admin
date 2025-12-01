import React, { useState } from "react";
import Dashboard from "../../Pages/Dashboard/Dashboard";

export default function Doctor() {
  const [doctors, setDoctors] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  const qualifications = ["MBBS", "MD", "MS", "BDS", "MDS", "BHMS", "BAMS"];
  const specializations = [
    "Cardiologist",
    "Neurologist",
    "Orthopedic",
    "Dermatologist",
    "Pediatrician",
    "ENT Specialist",
    "Gynecologist"
  ];

  const initialForm = {
    name: "",
    qualification: "",
    specialization: "",
    email: "",
    phone: "",
    address: "",
    experience: ""
  };

  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});

  const openAddModal = () => {
    setShowModal(true);
    setIsEditing(false);
    setFormData(initialForm);
    setErrors({});
  };

  const openEditModal = (doctor) => {
    setShowModal(true);
    setIsEditing(true);
    setEditId(doctor.id);
    setFormData(doctor);
    setErrors({});
  };

  const closeModal = () => {
    setFormData(initialForm);
    setErrors({});
    setShowModal(false);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required.";
    if (!formData.qualification) newErrors.qualification = "Select qualification.";
    if (!formData.specialization) newErrors.specialization = "Select specialization.";
    if (!formData.email.trim()) newErrors.email = "Email is required.";
    else if (!/^\S+@\S+\.\S+$/.test(formData.email)) newErrors.email = "Invalid email.";
    if (!formData.phone.trim()) newErrors.phone = "Phone is required.";
    else if (!/^[0-9]{10}$/.test(formData.phone)) newErrors.phone = "Phone must be 10 digits.";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      if (isEditing) {
        setDoctors((prev) =>
          prev.map((doc) =>
            doc.id === editId ? { ...formData, id: editId } : doc
          )
        );
      } else {
        setDoctors((prev) => [
          { ...formData, id: Date.now().toString() },
          ...prev,
        ]);
      }
      closeModal();
    }
  };

  const handleDelete = (id) => {
    setDoctors((prev) => prev.filter((d) => d.id !== id));
  };

  return (
    <Dashboard>
      <div className="p-4 sm:p-6">
        
        {/* HEADER */}
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-semibold">Doctors</h1>
          <button
            onClick={openAddModal}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Add Doctor
          </button>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto bg-white rounded-lg shadow">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-2 border">Name</th>
                <th className="p-2 border">Qualification</th>
                <th className="p-2 border">Specialization</th>
                <th className="p-2 border">Email</th>
                <th className="p-2 border">Phone</th>
                <th className="p-2 border hidden sm:table-cell">Experience</th>
                <th className="p-2 border">Actions</th>
              </tr>
            </thead>

            <tbody>
              {doctors.length === 0 ? (
                <tr>
                  <td colSpan="7" className="p-4 text-center text-gray-500">
                    No doctors added yet.
                  </td>
                </tr>
              ) : (
                doctors.map((doc) => (
                  <tr key={doc.id} className="odd:bg-white even:bg-gray-50">
                    <td className="p-2 border">{doc.name}</td>
                    <td className="p-2 border">{doc.qualification}</td>
                    <td className="p-2 border">{doc.specialization}</td>
                    <td className="p-2 border">{doc.email}</td>
                    <td className="p-2 border">{doc.phone}</td>
                    <td className="p-2 border hidden sm:table-cell">{doc.experience} yrs</td>
                    <td className="p-2 border flex gap-2">

                      {/* EDIT BUTTON */}
                      <button
                        onClick={() => openEditModal(doc)}
                        className="px-2 py-1 bg-green-600 text-white rounded text-xs hover:bg-green-500"
                      >
                        Edit
                      </button>

                      {/* DELETE BUTTON */}
                      <button
                        onClick={() => handleDelete(doc.id)}
                        className="px-2 py-1 bg-blue-600 text-white rounded text-xs hover:bg-blue-500"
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

        {/* MODAL */}
        {showModal && (
          <div className="fixed inset-0 bg-blue-600 bg-opacity-50 flex justify-center items-center z-40 p-4">
            <div className="bg-white w-full max-w-xl rounded-xl shadow-xl p-6">

              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">
                  {isEditing ? "Edit Doctor" : "Add Doctor"}
                </h2>
                <button onClick={closeModal} className="text-gray-500 hover:text-gray-700">
                  ✕
                </button>
              </div>

              {/* FORM */}
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">

                {/* NAME */}
                <div className="md:col-span-2">
                  <label className="block font-medium mb-1">Doctor Name</label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full border px-3 py-2 rounded-lg ${errors.name ? "border-blue-600" : "border-gray-300"}`}
                  />
                  {errors.name && <p className="text-blue-600 text-sm">{errors.name}</p>}
                </div>

                {/* QUALIFICATION */}
                <div>
                  <label className="block font-medium mb-1">Qualification</label>
                  <select
                    name="qualification"
                    value={formData.qualification}
                    onChange={handleChange}
                    className={`w-full border px-3 py-2 rounded-lg ${errors.qualification ? "border-blue-600" : "border-gray-300"}`}
                  >
                    <option value="">Select</option>
                    {qualifications.map((q) => (
                      <option key={q} value={q}>{q}</option>
                    ))}
                  </select>
                  {errors.qualification && <p className="text-blue-600 text-sm">{errors.qualification}</p>}
                </div>

                {/* SPECIALIZATION */}
                <div>
                  <label className="block font-medium mb-1">Specialization</label>
                  <select
                    name="specialization"
                    value={formData.specialization}
                    onChange={handleChange}
                    className={`w-full border px-3 py-2 rounded-lg ${errors.specialization ? "border-blue-600" : "border-gray-300"}`}
                  >
                    <option value="">Select</option>
                    {specializations.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  {errors.specialization && <p className="text-blue-600 text-sm">{errors.specialization}</p>}
                </div>

                {/* EMAIL */}
                <div>
                  <label className="block font-medium mb-1">Email</label>
                  <input
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full border px-3 py-2 rounded-lg ${errors.email ? "border-blue-600" : "border-gray-300"}`}
                  />
                  {errors.email && <p className="text-blue-600 text-sm">{errors.email}</p>}
                </div>

                {/* PHONE */}
                <div>
                  <label className="block font-medium mb-1">Phone</label>
                  <input
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full border px-3 py-2 rounded-lg ${errors.phone ? "border-blue-600" : "border-gray-300"}`}
                  />
                  {errors.phone && <p className="text-blue-600 text-sm">{errors.phone}</p>}
                </div>

                {/* ADDRESS */}
                <div className="md:col-span-2">
                  <label className="block font-medium mb-1">Address</label>
                  <input
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full border px-3 py-2 rounded-lg border-gray-300"
                  />
                </div>

                {/* EXPERIENCE */}
                <div>
                  <label className="block font-medium mb-1">Experience (Years)</label>
                  <input
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    className={`w-full border px-3 py-2 rounded-lg ${errors.experience ? "border-blue-600" : "border-gray-300"}`}
                  />
                  {errors.experience && <p className="text-blue-600 text-sm">{errors.experience}</p>}
                </div>

                {/* BUTTONS */}
                <div className="md:col-span-2 flex justify-end gap-3 mt-2">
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
                    {isEditing ? "Update Doctor" : "Save Doctor"}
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
