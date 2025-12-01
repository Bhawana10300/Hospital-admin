import React from "react";

export default function DoctorForm({
  formData,
  errors,
  qualifications,
  specializations,
  handleChange,
  handleSubmit,
  closeModal,
  isEditing
}) {
  return (
    <div className="fixed inset-0 bg-blue-600 bg-opacity-50 flex justify-center items-center p-4">
      <div className="bg-white w-full max-w-xl rounded-xl shadow-xl p-6">

        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">
            {isEditing ? "Edit Doctor" : "Add Doctor"}
          </h2>

          <button onClick={closeModal} className="text-gray-500 hover:text-gray-700">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div className="md:col-span-2">
            <label>Doctor Name</label>
            <input name="name" value={formData.name} onChange={handleChange}
              className="w-full border px-3 py-2 rounded-lg" />
            {errors.name && <p className="text-blue-600 text-sm">{errors.name}</p>}
          </div>

          <div>
            <label>Qualification</label>
            <select name="qualification" value={formData.qualification} onChange={handleChange}
              className="w-full border px-3 py-2 rounded-lg">

              <option value="">Select</option>
              {qualifications.map(q => (
                <option key={q.id} value={q.id}>{q.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label>Specialization</label>
            <select name="specialization" value={formData.specialization} onChange={handleChange}
              className="w-full border px-3 py-2 rounded-lg">

              <option value="">Select</option>
              {specializations.map(s => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label>Email</label>
            <input name="email" value={formData.email} onChange={handleChange}
              className="w-full border px-3 py-2 rounded-lg" />
          </div>

          <div>
            <label>Phone</label>
            <input name="phone" value={formData.phone} onChange={handleChange}
              className="w-full border px-3 py-2 rounded-lg" />
          </div>

          <div className="md:col-span-2">
            <label>Address</label>
            <input name="address" value={formData.address} onChange={handleChange}
              className="w-full border px-3 py-2 rounded-lg" />
          </div>

          <div>
            <label>Experience (Years)</label>
            <input name="experience" value={formData.experience} onChange={handleChange}
              className="w-full border px-3 py-2 rounded-lg" />
          </div>

          <div className="md:col-span-2 flex justify-end gap-3">
            <button type="button" onClick={closeModal} className="px-4 py-2 bg-gray-200 rounded-lg">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg">
              {isEditing ? "Update" : "Save"}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
