import React, { useState } from "react";
import Dashboard from "../../Pages/Dashboard/Dashboard";

export default function Reports() {
  const [reportType, setReportType] = useState("appointments");

  // Sample data for demonstration
  const sampleDoctors = [
    { id: "1", name: "Dr. John Doe", specialization: "Cardiologist", department: "Cardiology" },
    { id: "2", name: "Dr. Jane Smith", specialization: "Neurologist", department: "Neurology" },
  ];

  const sampleAppointments = [
    { id: "1", patientName: "Alice", doctor: "Dr. John Doe", date: "2025-12-01", time: "10:00 AM" },
    { id: "2", patientName: "Bob", doctor: "Dr. Jane Smith", date: "2025-12-02", time: "11:00 AM" },
  ];

  const samplePatients = [
    { id: "1", name: "Alice", email: "alice@example.com", phone: "1234567890" },
    { id: "2", name: "Bob", email: "bob@example.com", phone: "0987654321" },
  ];

  
  const renderRows = () => {
    if (reportType === "doctors") {
      return sampleDoctors.map((doc) => (
        <tr key={doc.id} className="odd:bg-white even:bg-gray-50">
          <td className="p-2 border">{doc.name}</td>
          <td className="p-2 border">{doc.specialization}</td>
          <td className="p-2 border">{doc.department}</td>
        </tr>
      ));
    } else if (reportType === "appointments") {
      return sampleAppointments.map((appt) => (
        <tr key={appt.id} className="odd:bg-white even:bg-gray-50">
          <td className="p-2 border">{appt.patientName}</td>
          <td className="p-2 border">{appt.doctor}</td>
          <td className="p-2 border">{appt.date}</td>
          <td className="p-2 border">{appt.time}</td>
        </tr>
      ));
    } else if (reportType === "patients") {
      return samplePatients.map((pat) => (
        <tr key={pat.id} className="odd:bg-white even:bg-gray-50">
          <td className="p-2 border">{pat.name}</td>
          <td className="p-2 border">{pat.email}</td>
          <td className="p-2 border">{pat.phone}</td>
        </tr>
      ));
    }
  };

  // Table headers based on report type
  const getHeaders = () => {
    if (reportType === "doctors") return ["Name", "Specialization", "Department"];
    if (reportType === "appointments") return ["Patient Name", "Doctor", "Date", "Time"];
    if (reportType === "patients") return ["Name", "Email", "Phone"];
  };

  return (
    <Dashboard>
      <div className="p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 gap-3">
          <h1 className="text-xl font-semibold text-blue-600">Hospital Reports</h1>
          <div>
            <label className="mr-2 font-medium">Select Report:</label>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="border rounded-lg px-3 py-2"
            >
              <option value="appointments">Appointments</option>
              <option value="doctors">Doctors</option>
              <option value="patients">Patients</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto bg-white rounded-lg shadow">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                {getHeaders().map((header) => (
                  <th key={header} className="p-2 border">{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {renderRows().length > 0 ? (
                renderRows()
              ) : (
                <tr>
                  <td colSpan={getHeaders().length} className="p-4 text-center text-gray-500">
                    No data available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex justify-end">
          <button
            onClick={() => alert("Export to CSV functionality can be implemented here")}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Export Report
          </button>
        </div>
      </div>
    </Dashboard>
  );
}
