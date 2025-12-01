import React from "react";
import Sidebar from "../../Layout/Sidebar";
import Dashboard from "../../Pages/Dashboard/Dashboard";

export default function Prescription() {
  const prescriptions = [
    {
      id: 1,
      patient: "Bhawana Chhetri",
      medication: "Amoxicillin 500mg",
      dosage: "1 capsule, 3 times daily",
      duration: "7 days",
      doctor: "Dr. Smith",
      date: "2025-01-12",
    },
    {
      id: 2,
      patient: "Sarah Abdulllah",
      medication: "Ibuprofen 200mg",
      dosage: "2 tablets, as needed",
      duration: "5 days",
      doctor: "Dr. Adams",
      date: "2025-01-15",
    },
  ];

  return (
    <Dashboard>
      <div className=" w-full flex justify-center bg-gray-50 min-h-screen">
        {" "}
        <div className="w-full max-w-4xl bg-white shadow-lg rounded-2xl top-0 ">
          {" "}
          <h1 className="text-2xl font-bold mb-6 text-blue-600">
            Prescription Details
          </h1>
          <div className="space-y-5">
            {prescriptions.map((item) => (
              <div
                key={item.id}
                className="border rounded-xl p-5 shadow-sm hover:shadow-md transition bg-gray-50"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-blue-600">Patient</p>
                    <p className="text-lg font-semibold">{item.patient}</p>
                  </div>
                  <div>
                    <p className="text-sm text-blue-600">Date</p>
                    <p className="text-lg font-semibold">{item.date}</p>
                  </div>
                  <div>
                    <p className="text-sm text-blue-600">Medication</p>
                    <p className="text-lg font-semibold">{item.medication}</p>
                  </div>
                  <div>
                    <p className="text-sm text-blue-600">Doctor</p>
                    <p className="text-lg font-semibold">{item.doctor}</p>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="text-sm text-blue-600">Dosage</p>
                  <p className="text-base font-medium">{item.dosage}</p>
                </div>

                <div className="mt-2">
                  <p className="text-sm text-blue-600">Duration</p>
                  <p className="text-base font-medium">{item.duration}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Dashboard>
  );
}
