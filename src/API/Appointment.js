import { API_URL } from "./config";

export const fetchAppointmentsAPI = async () => {
  const res = await fetch("https://appoinment-system-backend-1.onrender.com/");
  return res.json();
};

export const createAppointmentAPI = async (data) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const updateAppointmentAPI = async (id, data) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const deleteAppointmentAPI = async (id) => {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
};
