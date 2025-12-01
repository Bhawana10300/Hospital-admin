import React, { useEffect, useMemo, useState } from "react";
import Dashboard from "../../Pages/Dashboard/Dashboard";



const MS_IN_DAY = 24 * 60 * 60 * 1000;

export default function History(
  
) {
  
  const [appointmentsRaw, setAppointmentsRaw] = useState([]);
  const [doctorsRaw, setDoctorsRaw] = useState([]);

  // UI state
  const [query, setQuery] = useState("");
  const [eventType, setEventType] = useState("all"); // all / appointment / doctor
  const [selectedDoctor, setSelectedDoctor] = useState(""); // doctor's name filter (for appointments)
  const [selectedSpecialization, setSelectedSpecialization] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [viewMode, setViewMode] = useState("timeline"); // timeline / table
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  
  useEffect(() => {
    const appts = JSON.parse(localStorage.getItem("appointmentsHistory")) || [];
    const docs = JSON.parse(localStorage.getItem("doctorsHistory")) || [];
    setAppointmentsRaw(appts);
    setDoctorsRaw(docs);
  }, []);

  // Utility: infer a numeric timestamp for sorting
  const inferTimestamp = (item, type) => {
    // If item.id is numeric-ish (we stored id = Date.now().toString()), use it
    if (item?.id && /^[0-9]+$/.test(String(item.id))) {
      return Number(item.id);
    }

    // For appointments, if there's a date/time, build timestamp (local)
    if (type === "appointment") {
      if (item.date) {
        const timePart = item.time || "00:00";
        const iso = `${item.date}T${timePart}`;
        const t = Date.parse(iso);
        if (!Number.isNaN(t)) return t;
      }
    }

    // For doctors, maybe they saved createdAt; check common fields
    if (item.createdAt) {
      const t = Date.parse(item.createdAt);
      if (!Number.isNaN(t)) return t;
    }

    // fallback to now
    return Date.now();
  };

  // Normalize and merge into combined list
  const combined = useMemo(() => {
    const appts = (appointmentsRaw || []).map((a) => ({
      raw: a,
      id: a.id || `${Date.now()}-appt`,
      type: "appointment",
      title: `${a.patientName || "Unknown Patient"} — ${a.doctor || "Unknown Doctor"}`,
      subtitle: a.doctor || "",
      timestamp: inferTimestamp(a, "appointment"),
      meta: {
        patientName: a.patientName,
        doctor: a.doctor,
        email: a.email,
        phone: a.phone,
        date: a.date,
        time: a.time,
      },
    }));

    const docs = (doctorsRaw || []).map((d) => ({
      raw: d,
      id: d.id || `${Date.now()}-doc`,
      type: "doctor",
      title: `${d.name || "Unknown Doctor"}`,
      subtitle: d.specialization || d.department || "",
      timestamp: inferTimestamp(d, "doctor"),
      meta: {
        name: d.name,
        specialization: d.specialization,
        department: d.department,
        email: d.email,
        phone: d.phone,
        fees: d.fees,
      },
    }));

    // Merge and sort descending (newest first)
    const merged = [...appts, ...docs].sort((a, b) => b.timestamp - a.timestamp);
    return merged;
  }, [appointmentsRaw, doctorsRaw]);

  // Dynamic lists for filter options
  const doctorNames = useMemo(() => {
    const set = new Set();
    doctorsRaw.forEach((d) => d.name && set.add(d.name));
    appointmentsRaw.forEach((a) => a.doctor && set.add(a.doctor));
    return Array.from(set).sort();
  }, [appointmentsRaw, doctorsRaw]);

  const specializations = useMemo(() => {
    const set = new Set();
    doctorsRaw.forEach((d) => d.specialization && set.add(d.specialization));
    appointmentsRaw.forEach((a) => a.specialization && set.add(a.specialization));
    return Array.from(set).sort();
  }, [appointmentsRaw, doctorsRaw]);

  const departments = useMemo(() => {
    const set = new Set();
    doctorsRaw.forEach((d) => d.department && set.add(d.department));
    return Array.from(set).sort();
  }, [doctorsRaw]);

  // Filtering + searching
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return combined.filter((item) => {
      // event type filter
      if (eventType !== "all" && item.type !== eventType) return false;

      // doctor filter
      if (selectedDoctor && item.type === "appointment" && item.meta.doctor !== selectedDoctor)
        return false;
      // if selectedDoctor wants to match doctor additions as well:
      if (selectedDoctor && item.type === "doctor" && item.meta.name !== selectedDoctor) return false;

      // specialization filter: apply to either meta.specialization or subtitle
      if (selectedSpecialization) {
        const s = selectedSpecialization.toLowerCase();
        const has =
          (item.meta.specialization && item.meta.specialization.toLowerCase() === s) ||
          (item.subtitle && item.subtitle.toLowerCase() === s);
        if (!has) return false;
      }

      // department filter (doctors mainly)
      if (selectedDepartment) {
        if (!item.meta.department || item.meta.department !== selectedDepartment) return false;
      }

      // date range filter (use timestamp normalized to local date)
      if (dateFrom || dateTo) {
        const fromTs = dateFrom ? Date.parse(dateFrom) : -Infinity;
        // dateTo should include the whole day: add one day minus 1ms
        const toTs = dateTo ? Date.parse(dateTo) + MS_IN_DAY - 1 : Infinity;
        if (item.timestamp < fromTs || item.timestamp > toTs) return false;
      }

      // global query search across common fields
      if (q) {
        // check many fields
        const fields = [
          item.title,
          item.subtitle,
          item.meta.patientName,
          item.meta.doctor,
          item.meta.email,
          item.meta.phone,
          item.meta.name,
          item.meta.specialization,
          item.meta.department,
          item.meta.fees,
          item.meta.date,
          item.meta.time,
        ]
          .filter(Boolean)
          .map((f) => String(f).toLowerCase());

        // match if any field contains the query
        return fields.some((f) => f.includes(q));
      }

      return true;
    });
  }, [
    combined,
    query,
    eventType,
    selectedDoctor,
    selectedSpecialization,
    selectedDepartment,
    dateFrom,
    dateTo,
  ]);

  // Pagination calculations
  const totalItems = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(1);
  }, [totalPages]); // reset page when totalPages changes

  const paginated = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filtered.slice(start, start + itemsPerPage);
  }, [filtered, currentPage, itemsPerPage]);

  // Delete handlers — remove from localStorage + update state
  const removeItem = (item) => {
    if (item.type === "appointment") {
      const appts = (JSON.parse(localStorage.getItem("appointmentsHistory")) || []).filter(
        (a) => String(a.id) !== String(item.id)
      );
      localStorage.setItem("appointmentsHistory", JSON.stringify(appts));
      setAppointmentsRaw(appts);
    } else if (item.type === "doctor") {
      const docs = (JSON.parse(localStorage.getItem("doctorsHistory")) || []).filter(
        (d) => String(d.id) !== String(item.id)
      );
      localStorage.setItem("doctorsHistory", JSON.stringify(docs));
      setDoctorsRaw(docs);
    }
  };

  // Clear all history
  const clearAll = () => {
    if (!window.confirm("Clear ALL history for appointments and doctors? This cannot be undone.")) return;
    localStorage.removeItem("appointmentsHistory");
    localStorage.removeItem("doctorsHistory");
    setAppointmentsRaw([]);
    setDoctorsRaw([]);
  };

  // Helper format date/time
  const formatDate = (ts) => {
    const d = new Date(ts);
    return d.toLocaleString();
  };

  // Group paginated items by date (YYYY-MM-DD) for timeline
  const groupedByDate = useMemo(() => {
    const groups = {};
    paginated.forEach((item) => {
      const d = new Date(item.timestamp);
      const key = d.toISOString().slice(0, 10); // yyyy-mm-dd
      if (!groups[key]) groups[key] = [];
      groups[key].push(item);
    });

    // Sort dates descending
    const sortedDates = Object.keys(groups)
      .sort((a, b) => (a < b ? 1 : -1))
      .map((k) => ({ date: k, items: groups[k] }));

    return sortedDates;
  }, [paginated]);

  return (
    <Dashboard>
      <div className="p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
          <h1 className="text-2xl font-semibold text-blue-600">History</h1>

          <div className="flex gap-2 items-center">
            <button
              onClick={() => setViewMode((v) => (v === "timeline" ? "table" : "timeline"))}
              className="px-3 py-2 rounded-md bg-gray-100 hover:bg-gray-200 text-sm"
            >
              {viewMode === "timeline" ? "Switch to Table" : "Switch to Timeline"}
            </button>

            <button onClick={clearAll} className="px-3 py-2 rounded-md bg-blue-600 text-white text-sm hover:bg-red-500">
              Clear All
            </button>
          </div>
        </div>

        {/* Filters + Search */}
        <div className="bg-white rounded-lg shadow p-4 mb-4 grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="col-span-1 md:col-span-1">
            <label className="block text-sm font-medium mb-1">Search</label>
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search by patient, doctor, email, specialization..."
              className="w-full border rounded-lg px-3 py-2 border-gray-300"
            />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:col-span-2">
            <div>
              <label className="block text-sm font-medium mb-1">Event Type</label>
              <select
                value={eventType}
                onChange={(e) => {
                  setEventType(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full border rounded-lg px-3 py-2 border-gray-300"
              >
                <option value="all">All</option>
                <option value="appointment">Appointment</option>
                <option value="doctor">Doctor</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Doctor</label>
              <select
                value={selectedDoctor}
                onChange={(e) => {
                  setSelectedDoctor(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full border rounded-lg px-3 py-2 border-gray-300"
              >
                <option value="">All</option>
                {doctorNames.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Specialization</label>
              <select
                value={selectedSpecialization}
                onChange={(e) => {
                  setSelectedSpecialization(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full border rounded-lg px-3 py-2 border-gray-300"
              >
                <option value="">All</option>
                {specializations.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Department</label>
              <select
                value={selectedDepartment}
                onChange={(e) => {
                  setSelectedDepartment(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full border rounded-lg px-3 py-2 border-gray-300"
              >
                <option value="">All</option>
                {departments.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">From</label>
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => {
                  setDateFrom(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full border rounded-lg px-3 py-2 border-gray-300"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">To</label>
              <input
                type="date"
                value={dateTo}
                onChange={(e) => {
                  setDateTo(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full border rounded-lg px-3 py-2 border-gray-300"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Items / page</label>
              <select
                value={itemsPerPage}
                onChange={(e) => {
                  setItemsPerPage(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="w-full border rounded-lg px-3 py-2 border-gray-300"
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Reset</label>
              <button
                onClick={() => {
                  setQuery("");
                  setEventType("all");
                  setSelectedDoctor("");
                  setSelectedSpecialization("");
                  setSelectedDepartment("");
                  setDateFrom("");
                  setDateTo("");
                  setCurrentPage(1);
                }}
                className="w-full px-3 py-2 rounded-lg bg-gray-100 hover:bg-gray-200"
              >
                Reset Filters
              </button>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Timeline / Table column */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow p-4">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-semibold">Combined History ({totalItems})</h2>
                <div className="text-sm text-gray-500">Page {currentPage} / {totalPages}</div>
              </div>

              {viewMode === "timeline" ? (
                // Timeline view: groupedByDate
                <>
                  {groupedByDate.length === 0 ? (
                    <div className="p-6 text-center text-gray-500">No items to show.</div>
                  ) : (
                    groupedByDate.map(({ date, items }) => (
                      <div key={date} className="mb-6">
                        <div className="text-sm font-medium text-gray-600 mb-3">{date}</div>
                        <div className="space-y-3">
                          {items.map((it) => (
                            <div key={it.id} className="flex gap-3 items-start bg-gray-50 rounded-md p-3">
                              <div className="w-10 flex-shrink-0">
                                <div
                                  className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold ${
                                    it.type === "doctor" ? "bg-blue-600" : "bg-green-600"
                                  }`}
                                >
                                  {it.type === "doctor" ? "D" : "A"}
                                </div>
                              </div>

                              <div className="flex-1">
                                <div className="flex items-center justify-between">
                                  <div>
                                    <div className="font-semibold">{it.title}</div>
                                    <div className="text-sm text-gray-500">{it.subtitle}</div>
                                  </div>
                                  <div className="text-xs text-gray-500">{formatDate(it.timestamp)}</div>
                                </div>

                                {/* Details */}
                                <div className="mt-2 text-sm text-gray-600 grid grid-cols-1 sm:grid-cols-2 gap-1">
                                  {it.type === "appointment" ? (
                                    <>
                                      <div><strong>Patient:</strong> {it.meta.patientName}</div>
                                      <div><strong>Doctor:</strong> {it.meta.doctor}</div>
                                      <div><strong>Date:</strong> {it.meta.date || "-"}</div>
                                      <div><strong>Time:</strong> {it.meta.time || "-"}</div>
                                    </>
                                  ) : (
                                    <>
                                      <div><strong>Spec:</strong> {it.meta.specialization || "-"}</div>
                                      <div><strong>Dept:</strong> {it.meta.department || "-"}</div>
                                      <div><strong>Fees:</strong> {it.meta.fees || "-"}</div>
                                      <div><strong>Phone:</strong> {it.meta.phone || "-"}</div>
                                    </>
                                  )}
                                </div>

                                <div className="mt-3 flex gap-2">
                                  <button
                                    onClick={() => removeItem(it)}
                                    className="px-2 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-300"
                                  >
                                    Remove
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))
                  )}

                  {/* Pagination controls */}
                  <div className="mt-4 flex items-center justify-between">
                    <div className="text-sm text-gray-600">
                      Showing {Math.min((currentPage - 1) * itemsPerPage + 1, totalItems)} -
                      {Math.min(currentPage * itemsPerPage, totalItems)} of {totalItems}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                        disabled={currentPage === 1}
                        className="px-3 py-1 rounded bg-gray-100 hover:bg-gray-200 disabled:opacity-50"
                      >
                        Prev
                      </button>
                      <button
                        onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                        disabled={currentPage === totalPages}
                        className="px-3 py-1 rounded bg-gray-100 hover:bg-gray-200 disabled:opacity-50"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                // Table view
                <>
                  {paginated.length === 0 ? (
                    <div className="p-6 text-center text-gray-500">No items to show.</div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="p-2 border">Type</th>
                            <th className="p-2 border">Title</th>
                            <th className="p-2 border">Details</th>
                            <th className="p-2 border">When</th>
                            <th className="p-2 border">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {paginated.map((it) => (
                            <tr key={it.id} className="odd:bg-white even:bg-gray-50">
                              <td className="p-2 border">{it.type}</td>
                              <td className="p-2 border">
                                <div className="font-semibold">{it.title}</div>
                                <div className="text-xs text-gray-500">{it.subtitle}</div>
                              </td>
                              <td className="p-2 border text-sm text-gray-600">
                                {it.type === "appointment" ? (
                                  <>
                                    <div><strong>Patient:</strong> {it.meta.patientName}</div>
                                    <div><strong>Doctor:</strong> {it.meta.doctor}</div>
                                  </>
                                ) : (
                                  <>
                                    <div><strong>Spec:</strong> {it.meta.specialization}</div>
                                    <div><strong>Dept:</strong> {it.meta.department}</div>
                                  </>
                                )}
                              </td>
                              <td className="p-2 border text-sm">{formatDate(it.timestamp)}</td>
                              <td className="p-2 border">
                                <button
                                  onClick={() => removeItem(it)}
                                  className="px-2 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-300"
                                >
                                  Remove
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Pagination controls (table) */}
                  <div className="mt-4 flex items-center justify-between">
                    <div className="text-sm text-gray-600">
                      Showing {Math.min((currentPage - 1) * itemsPerPage + 1, totalItems)} -
                      {Math.min(currentPage * itemsPerPage, totalItems)} of {totalItems}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                        disabled={currentPage === 1}
                        className="px-3 py-1 rounded bg-gray-100 hover:bg-gray-200 disabled:opacity-50"
                      >
                        Prev
                      </button>
                      <button
                        onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                        disabled={currentPage === totalPages}
                        className="px-3 py-1 rounded bg-gray-100 hover:bg-gray-200 disabled:opacity-50"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Right column: quick stats & filters summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-4">
              <h3 className="text-lg font-semibold mb-2">Quick Stats</h3>
              <div className="text-sm text-gray-600 space-y-2">
                <div>Total combined events: <strong>{combined.length}</strong></div>
                <div>Appointments: <strong>{appointmentsRaw.length}</strong></div>
                <div>Doctors: <strong>{doctorsRaw.length}</strong></div>
                <div>Filtered results: <strong>{totalItems}</strong></div>
                <div>Selected page size: <strong>{itemsPerPage}</strong></div>
              </div>

              <div className="mt-4">
                <h4 className="font-medium mb-2">Active filters</h4>
                <div className="text-sm text-gray-600 space-y-1">
                  <div>Event: <strong>{eventType}</strong></div>
                  <div>Doctor: <strong>{selectedDoctor || "All"}</strong></div>
                  <div>Spec: <strong>{selectedSpecialization || "All"}</strong></div>
                  <div>Dept: <strong>{selectedDepartment || "All"}</strong></div>
                  <div>Date: <strong>{dateFrom || "—"} ➜ {dateTo || "—"}</strong></div>
                </div>
              </div>

              <div className="mt-4">
                <h4 className="font-medium mb-2">Jump to</h4>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => {
                      setSelectedDoctor("");
                      setSelectedSpecialization("");
                      setSelectedDepartment("");
                      setDateFrom("");
                      setDateTo("");
                      setQuery("");
                      setEventType("all");
                      setCurrentPage(1);
                    }}
                    className="px-3 py-2 rounded bg-gray-100 hover:bg-gray-200 text-sm"
                  >
                    Clear everything
                  </button>

                  {doctorNames.length > 0 && (
                    <select
                      onChange={(e) => {
                        setSelectedDoctor(e.target.value);
                        setCurrentPage(1);
                      }}
                      value={selectedDoctor}
                      className="w-full border rounded px-2 py-2 border-gray-300 text-sm"
                    >
                      <option value="">— Jump to a doctor —</option>
                      {doctorNames.map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> {/* end container */}
    </Dashboard>
  );
}
