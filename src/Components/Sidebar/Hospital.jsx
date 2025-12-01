import React, { useState } from "react";
import Dashboard from "../../Pages/Dashboard/Dashboard";

export default function Hospital() {
  const [doctors, setDoctors] = useState([]);
  const [doctorForm, setDoctorForm] = useState({
    name: "",
    specialization: "",
    category: ""
  });

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [doctorHistoryModal, setDoctorHistoryModal] = useState(false);
  const [selectedDoctorHistory, setSelectedDoctorHistory] = useState([]);

  const [appointments, setAppointments] = useState([]);
  const [appointmentForm, setAppointmentForm] = useState({
    patient: "",
    doctor: "",
    date: "",
    time: ""
  });

  const [appointmentHistoryModal, setAppointmentHistoryModal] =
    useState(false);
  const [selectedAppointmentHistory, setSelectedAppointmentHistory] =
    useState([]);

  const [patients, setPatients] = useState([]);
  const [patientForm, setPatientForm] = useState({
    name: "",
    email: "",
    phone: ""
  });

  
  const saveDoctorHistory = (doctor) => {
    const history = JSON.parse(localStorage.getItem("doctorsHistory")) || [];
    history.push({
      ...doctor,
      type: "Doctor Added",
      timestamp: Date.now()
    });
    localStorage.setItem("doctorsHistory", JSON.stringify(history));
  };

  
  const saveAppointmentHistory = (appt) => {
    const history =
      JSON.parse(localStorage.getItem("appointmentsHistory")) || [];
    history.push({
      ...appt,
      type: "Appointment Scheduled",
      timestamp: Date.now()
    });
    localStorage.setItem("appointmentsHistory", JSON.stringify(history));
  };

  
  const handleDoctorSubmit = (e) => {
    e.preventDefault();
    const newDoctor = { ...doctorForm, id: Date.now().toString() };
    setDoctors([newDoctor, ...doctors]);
    saveDoctorHistory(newDoctor);
    setDoctorForm({ name: "", specialization: "", category: "" });
  };

  const openDoctorHistory = (doctor) => {
    const history = JSON.parse(localStorage.getItem("doctorsHistory")) || [];
    setSelectedDoctorHistory(history.filter((h) => h.name === doctor.name));
    setDoctorHistoryModal(true);
  };

  
  const handleAppointmentSubmit = (e) => {
    e.preventDefault();
    const newAppointment = {
      ...appointmentForm,
      id: Date.now().toString()
    };
    setAppointments([newAppointment, ...appointments]);
    saveAppointmentHistory(newAppointment);
    setAppointmentForm({ patient: "", doctor: "", date: "", time: "" });
  };

  const openAppointmentHistory = (appt) => {
    const history =
      JSON.parse(localStorage.getItem("appointmentsHistory")) || [];
    setSelectedAppointmentHistory(
      history.filter((h) => h.patient === appt.patient)
    );
    setAppointmentHistoryModal(true);
  };

  
  const handlePatientSubmit = (e) => {
    e.preventDefault();
    const newPatient = { ...patientForm, id: Date.now().toString() };
    setPatients([newPatient, ...patients]);
    setPatientForm({ name: "", email: "", phone: "" });
  };

 
  const uniqueCategories = [
    "All",
    ...new Set(doctors.map((doc) => doc.category))
  ];

  const filteredDoctors =
    selectedCategory === "All"
      ? doctors
      : doctors.filter((doc) => doc.category === selectedCategory);

  
  const combinedHistory = [
    ...(JSON.parse(localStorage.getItem("doctorsHistory")) || []),
    ...(JSON.parse(localStorage.getItem("appointmentsHistory")) || [])
  ].sort((a, b) => b.timestamp - a.timestamp);

 
  return (
    <Dashboard>
    <div className="p-4 space-y-6">
      <h1 className="text-2xl font-bold mb-4 text-blue-600">
        Hospital Management
      </h1>

      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white shadow rounded p-4">
          Total Doctors: {doctors.length}
        </div>
        <div className="bg-white shadow rounded p-4">
          Total Patients: {patients.length}
        </div>
        <div className="bg-white shadow rounded p-4">
          Total Appointments: {appointments.length}
        </div>
      </div>

     
      <div className="bg-white shadow rounded p-4 grid grid-cols-1 md:grid-cols-4 gap-4">

        
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="md:hidden mb-3 bg-blue-600 text-white px-3 py-1 rounded"
        >
          {sidebarOpen ? "Hide Categories" : "Show Categories"}
        </button>

        
        <div className="hidden md:block">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="bg-blue-600 text-white px-3 py-1 rounded mb-3"
          >
            {sidebarOpen ? "⮜ Collapse" : "⮞ Expand"}
          </button>
        </div>

        
        <div
          className={`border-r p-2 transition-all duration-300 
            ${sidebarOpen ? "w-full md:w-48 opacity-100" : "w-0 md:w-12 opacity-0 md:opacity-100 overflow-hidden"}
          `}
        >
          <h2
            className={`font-semibold mb-3 text-blue-700 transition-all duration-300 
            ${sidebarOpen ? "opacity-100" : "opacity-0"}
          `}
          >
            Categories
          </h2>

          {uniqueCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`
                block w-full text-left p-2 rounded mb-1 transition-all duration-300
                ${selectedCategory === cat ? "bg-blue-600 text-white" : "hover:bg-gray-100"}
                ${sidebarOpen ? "opacity-100" : "opacity-0"}
              `}
            >
              {sidebarOpen ? cat : "•"}
            </button>
          ))}
        </div>

        
        <div className="md:col-span-3">
          <h2 className="font-semibold mb-2">
            Doctors — {selectedCategory}
          </h2>

          
          <form className="flex gap-2 mb-3" onSubmit={handleDoctorSubmit}>
            <input
              type="text"
              placeholder="Name"
              className="border p-1 rounded flex-1"
              value={doctorForm.name}
              onChange={(e) =>
                setDoctorForm({ ...doctorForm, name: e.target.value })
              }
            />

            <input
              type="text"
              placeholder="Specialization"
              className="border p-1 rounded flex-1"
              value={doctorForm.specialization}
              onChange={(e) =>
                setDoctorForm({
                  ...doctorForm,
                  specialization: e.target.value
                })
              }
            />

            <select
              className="border p-1 rounded flex-1"
              value={doctorForm.category}
              onChange={(e) =>
                setDoctorForm({ ...doctorForm, category: e.target.value })
              }
              required
            >
              <option value="">Select Category</option>
              <option value="Cardiologist">Cardiologist</option>
              <option value="Dermatologist">Dermatologist</option>
              <option value="Neurologist">Neurologist</option>
              <option value="Pediatrician">Pediatrician</option>
              <option value="Orthopedic">Orthopedic</option>
              <option value="General Physician">General Physician</option>
            </select>

            <button className="bg-blue-600 text-white px-2 rounded">
              Add
            </button>
          </form>

        
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className="border p-1">Name</th>
                <th className="border p-1">Specialization</th>
                <th className="border p-1">Category</th>
                <th className="border p-1">History</th>
              </tr>
            </thead>
            <tbody>
              {filteredDoctors.map((doc) => (
                <tr key={doc.id} className="odd:bg-gray-50">
                  <td className="border p-1">{doc.name}</td>
                  <td className="border p-1">{doc.specialization}</td>
                  <td className="border p-1">{doc.category}</td>
                  <td className="border p-1">
                    <button
                      className="bg-blue-600 text-white px-2 py-1 rounded text-xs hover:bg-blue-700"
                      onClick={() => openDoctorHistory(doc)}
                    >
                      View History
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      
      <div className="bg-white shadow rounded p-4">
        <h2 className="font-semibold mb-2">Patients</h2>
        <form className="flex gap-2 mb-2" onSubmit={handlePatientSubmit}>
          <input
            type="text"
            placeholder="Name"
            className="border p-1 rounded flex-1"
            value={patientForm.name}
            onChange={(e) =>
              setPatientForm({ ...patientForm, name: e.target.value })
            }
          />
          <input
            type="email"
            placeholder="Email"
            className="border p-1 rounded flex-1"
            value={patientForm.email}
            onChange={(e) =>
              setPatientForm({ ...patientForm, email: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="Phone"
            className="border p-1 rounded flex-1"
            value={patientForm.phone}
            onChange={(e) =>
              setPatientForm({ ...patientForm, phone: e.target.value })
            }
          />
          <button className="bg-blue-600 text-white px-2 rounded">
            Add
          </button>
        </form>

        <table className="w-full text-sm">
          <thead>
            <tr>
              <th className="border p-1">Name</th>
              <th className="border p-1">Email</th>
              <th className="border p-1">Phone</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((p) => (
              <tr key={p.id} className="odd:bg-gray-50">
                <td className="border p-1">{p.name}</td>
                <td className="border p-1">{p.email}</td>
                <td className="border p-1">{p.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      
      <div className="bg-white shadow rounded p-4">
        <h2 className="font-semibold mb-2">Combined History</h2>
        <div className="max-h-96 overflow-y-auto">
          {combinedHistory.length === 0 ? (
            <p className="text-gray-500">No history yet.</p>
          ) : (
            combinedHistory.map((h) => (
              <div key={h.timestamp} className="p-2 border-b">
                <p className="font-medium">{h.type}</p>
                <p>{h.name || h.patient}</p>
                <p className="text-gray-500 text-sm">
                  {new Date(h.timestamp).toLocaleString()}
                </p>
              </div>
            ))
          )}
        </div>
      </div>

      
      {doctorHistoryModal && (
        <Modal title="Doctor History" onClose={() => setDoctorHistoryModal(false)}>
          {selectedDoctorHistory.length === 0 ? (
            <p>No history found</p>
          ) : (
            selectedDoctorHistory.map((h, i) => (
              <p key={i}>
                {h.type} — {new Date(h.timestamp).toLocaleString()}
              </p>
            ))
          )}
        </Modal>
      )}

      
      {appointmentHistoryModal && (
        <Modal
          title="Appointment History"
          onClose={() => setAppointmentHistoryModal(false)}
        >
          {selectedAppointmentHistory.length === 0 ? (
            <p>No history found</p>
          ) : (
            selectedAppointmentHistory.map((h, i) => (
              <p key={i}>
                {h.type} — {new Date(h.timestamp).toLocaleString()}
              </p>
            ))
          )}
        </Modal>
      )}
    </div>
    </Dashboard>
  );
}


function Modal({ title, children, onClose }) {
  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-lg shadow-lg p-6">
        <div className="flex justify-between mb-4">
          <h2 className="text-xl font-semibold">{title}</h2>
          <button onClick={onClose}>✕</button>
        </div>
        <div>{children}</div>
      </div>
    </div>
    
  );
}
