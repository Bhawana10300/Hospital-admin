import React, { useEffect, useState } from "react";
import Dashboard from "../../Pages/Dashboard/Dashboard";
import DoctorForm from "../../components/Doctor/DoctorForm";
import {
  getDoctors,
  createDoctor,
  updateDoctor,
  deleteDoctor
} from "../../api/doctorApi";

export default function Doctor() {
  const [doctors, setDoctors] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  const qualifications = [
    { id: 1, name: "MBBS" },
    { id: 2, name: "MD" },
    { id: 3, name: "MS" },
  ];

  const specializations = [
    { id: 1, name: "Cardiologist" },
    { id: 2, name: "Neurologist" },
    { id: 3, name: "Dermatologist" },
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

  // FETCH DOCTORS
  useEffect(() => {
    getDoctors().then(res => setDoctors(res.data));
  }, []);

  const openAddModal = () => {
    setShowModal(true);
    setIsEditing(false);
    setFormData(initialForm);
  };

  const openEditModal = (doctor) => {
    setShowModal(true);
    setIsEditing(true);
    setEditId(doctor.id);
    setFormData(doctor);
  };

  const closeModal = () => setShowModal(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // SAVE / UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isEditing) {
      await updateDoctor(editId, formData);
    } else {
      await createDoctor(formData);
    }

    const refreshed = await getDoctors();
    setDoctors(refreshed.data);

    closeModal();
  };

  const handleDelete = async (id) => {
    await deleteDoctor(id);
    setDoctors(doctors.filter(d => d.id !== id));
  };

  return (
    <Dashboard>
      <div className="p-6">

        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-semibold">Doctors</h1>

          <button
            onClick={openAddModal}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg">
            Add Doctor
          </button>
        </div>

        <div className="overflow-x-auto bg-white rounded-lg shadow">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-2 border">Name</th>
                <th className="p-2 border">Qualification</th>
                <th className="p-2 border">Specialization</th>
                <th className="p-2 border">Email</th>
                <th className="p-2 border">Phone</th>
                <th className="p-2 border">Actions</th>
              </tr>
            </thead>

            <tbody>
              {doctors.map(doc => (
                <tr key={doc.id} className="odd:bg-white even:bg-gray-50">
                  <td className="p-2 border">{doc.name}</td>
                  <td className="p-2 border">{doc.qualification}</td>
                  <td className="p-2 border">{doc.specialization}</td>
                  <td className="p-2 border">{doc.email}</td>
                  <td className="p-2 border">{doc.phone}</td>

                  <td className="p-2 border flex gap-2">
                    <button onClick={() => openEditModal(doc)}
                      className="px-2 py-1 bg-green-600 text-white rounded text-xs">Edit</button>

                    <button onClick={() => handleDelete(doc.id)}
                      className="px-2 py-1 bg-red-600 text-white rounded text-xs">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

        {showModal && (
          <DoctorForm
            formData={formData}
            errors={errors}
            qualifications={qualifications}
            specializations={specializations}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            closeModal={closeModal}
            isEditing={isEditing}
          />
        )}

      </div>
    </Dashboard>
  );
}
