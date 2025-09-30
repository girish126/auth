import React, { useEffect, useState } from "react";
import API from "../../utils/api";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Complaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [form, setForm] = useState({
    society: "",
    property: "",
    complaint_category: "",
    description: "",
    priority: "Medium",
    status: "Pending",
  });
  const [search, setSearch] = useState("");
  const [filterPriority, setFilterPriority] = useState("");
  const [filterIssue, setFilterIssue] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [actionOpenId, setActionOpenId] = useState(null);
  const [assignModalId, setAssignModalId] = useState(null);
  const [selectedAssignee, setSelectedAssignee] = useState("");

  const societyOptions = ["Harmony Heights", "Sunrise Towers", "Green Acres Society"];
  const propertyOptions = ["Apartment A101", "Villa B005", "Flat C203"];
  const priorityOptions = ["Low", "Medium", "High"];
  const issueOptions = ["Water Issue", "Electricity Issue", "Maintenance Issue"];
  const statusOptions = ["Pending", "Working", "Success"];

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const res = await API.get("/complaints");
      setComplaints(res.data);
    } catch (err) {
      console.error("Failed to fetch complaints:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await API.put(`/complaints/${editId}`, form);
        toast.success("Complaint updated successfully!");
        setEditId(null);
      } else {
        await API.post("/complaints", form);
        toast.success("Complaint submitted successfully!");
      }
      setForm({
        society: "",
        property: "",
        complaint_category: "",
        description: "",
        priority: "Medium",
        status: "Pending",
      });
      setShowModal(false);
      fetchComplaints();
    } catch (err) {
      toast.error("Failed to submit complaint.");
    }
  };

  const handleEdit = (complaint) => {
    setForm({ ...complaint });
    setEditId(complaint.id);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this complaint?")) {
      try {
        await API.delete(`/complaints/${id}`);
        toast.success("Complaint deleted successfully!");
        fetchComplaints();
      } catch (err) {
        toast.error("Failed to delete complaint.");
      }
    }
  };

  const handleAssign = async (id, assignee) => {
    try {
      await API.patch(`/complaints/${id}/assign`, { assignee });
      toast.success(`Complaint assigned to ${assignee}`);
      fetchComplaints();
    } catch (err) {
      toast.error("Failed to assign complaint.");
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await API.patch(`/complaints/${id}/status`, { status });
      toast.success(`Status updated to ${status}`);
      fetchComplaints();
    } catch (err) {
      toast.error("Failed to update status.");
    }
  };

  const filteredComplaints = complaints.filter(
    (c) =>
      (c.society.toLowerCase().includes(search.toLowerCase()) ||
        c.property.toLowerCase().includes(search.toLowerCase()) ||
        c.complaint_category.toLowerCase().includes(search.toLowerCase())) &&
      (filterPriority ? c.priority === filterPriority : true) &&
      (filterIssue ? c.complaint_category === filterIssue : true)
  );

  const getStatusClass = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-200 text-yellow-800";
      case "Working":
        return "bg-blue-200 text-blue-800";
      case "Success":
        return "bg-green-200 text-green-800";
      default:
        return "bg-gray-200 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 md:p-10 space-y-10 pb-40">
      <ToastContainer position="top-right" />

      {/* Search + Filters */}
      <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Left: Search and Filters */}
        <div className="flex flex-col md:flex-row md:items-center gap-4 w-full md:w-auto">
          {/* Search */}
          <div className="relative w-full md:w-72">
            <input
              type="text"
              placeholder="Search complaints..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full p-3 pl-10 border rounded-full shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <span className="absolute left-3 top-3 text-gray-400">🔍</span>
          </div>

          {/* Priority Filter */}
          <div className="relative w-full md:w-40">
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="w-full p-3 border rounded-full shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="">Filter by Priority</option>
              {priorityOptions.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
            <span className="absolute right-3 top-3 text-gray-400">⚡</span>
          </div>

          {/* Issue Filter */}
          <div className="relative w-full md:w-40">
            <select
              value={filterIssue}
              onChange={(e) => setFilterIssue(e.target.value)}
              className="w-full p-3 border rounded-full shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="">Filter by Issue</option>
              {issueOptions.map((i) => (
                <option key={i} value={i}>{i}</option>
              ))}
            </select>
            <span className="absolute right-3 top-3 text-gray-400">🛠️</span>
          </div>
        </div>

        {/* Right: Add Complaint Button */}
        <button
          onClick={() => setShowModal(true)}
          className="mt-2 md:mt-0 px-6 py-3 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition text-base font-semibold"
        >
          ➕ Add Complaint
        </button>
      </div>

      {/* Complaints Table */}
      <div className="bg-white rounded-3xl shadow-xl p-6 overflow-x-auto">
        <h1 className="text-3xl md:text-4xl font-extrabold text-black mb-6 mt-4 md:mt-8">
          List of Complaints
        </h1>

        <table className="min-w-full border-collapse rounded-2xl overflow-hidden">
          <thead>
            <tr className="bg-blue-100 text-left text-gray-700">
              <th className="py-3 px-4">Society</th>
              <th className="py-3 px-4">Property</th>
              <th className="py-3 px-4">Issue</th>
              <th className="py-3 px-4">Priority</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Description</th>
              <th className="py-3 px-4">Assignee</th>
              <th className="py-3 px-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredComplaints.length > 0 ? (
              filteredComplaints.map((c) => (
                <tr key={c.id} className="border-b hover:bg-gray-50 transition">
                  <td className="py-3 px-4">{c.society}</td>
                  <td className="py-3 px-4">{c.property}</td>
                  <td className="py-3 px-4">{c.complaint_category}</td>
                  <td className={`py-3 px-4 font-semibold ${c.priority === "High" ? "text-red-600" : c.priority === "Medium" ? "text-yellow-600" : "text-green-600"}`}>{c.priority}</td>
                  <td>
                    <select
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusClass(c.status)}`}
                      value={c.status}
                      onChange={(e) => handleStatusChange(c.id, e.target.value)}
                    >
                      {statusOptions.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                  <td className="py-3 px-4">{c.description}</td>
                  <td className="py-3 px-4">{c.assignee || "-"}</td>
                  <td className="py-3 px-4 relative">
                    <div className="relative inline-block text-left w-full">
                      <button
                        onClick={() =>
                          setActionOpenId(actionOpenId === c.id ? null : c.id)
                        }
                        className="inline-flex justify-center w-full rounded-full border border-gray-300 shadow-sm px-3 py-1 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50"
                      >
                        Actions
                      </button>

                      {actionOpenId === c.id && (
                        <div className="origin-top-right absolute right-0 mt-2 w-40 rounded-2xl shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-10">
                          <div className="py-1 flex flex-col gap-1 px-2">
                            <button
                              onClick={() => { handleEdit(c); setActionOpenId(null); }}
                              className="text-left px-4 py-2 text-sm text-yellow-600 hover:bg-yellow-100 rounded-2xl"
                            >Edit</button>
                            <button
                              onClick={() => { handleDelete(c.id); setActionOpenId(null); }}
                              className="text-left px-4 py-2 text-sm text-red-600 hover:bg-red-100 rounded-2xl"
                            >Delete</button>
                            <button
                              onClick={() => { setAssignModalId(c.id); setSelectedAssignee(""); setActionOpenId(null); }}
                              className="text-left px-4 py-2 text-sm text-blue-600 hover:bg-blue-100 rounded-2xl"
                            >Assign</button>
                          </div>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="text-center py-6 text-gray-500">
                  No complaints found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white rounded-3xl shadow-2xl p-6 w-full max-w-lg relative">
            <button
              onClick={() => { setShowModal(false); setEditId(null); }}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xl font-bold"
            >&times;</button>
            <h2 className="text-2xl font-bold mb-4 text-blue-600">
              {editId ? "Edit Complaint" : "Add a Complaint"}
            </h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
              <select
                value={form.society}
                onChange={(e) => setForm({ ...form, society: e.target.value })}
                required
                className="w-full p-3 border rounded-2xl"
              >
                <option value="">Select Society</option>
                {societyOptions.map((soc) => (
                  <option key={soc} value={soc}>{soc}</option>
                ))}
              </select>
              <select
                value={form.property}
                onChange={(e) => setForm({ ...form, property: e.target.value })}
                required
                className="w-full p-3 border rounded-2xl"
              >
                <option value="">Select Property</option>
                {propertyOptions.map((prop) => (
                  <option key={prop} value={prop}>{prop}</option>
                ))}
              </select>
              <select
                value={form.complaint_category}
                onChange={(e) => setForm({ ...form, complaint_category: e.target.value })}
                required
                className="w-full p-3 border rounded-2xl"
              >
                <option value="">Select Issue</option>
                {issueOptions.map((i) => (
                  <option key={i} value={i}>{i}</option>
                ))}
              </select>
              <select
                value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value })}
                required
                className="w-full p-3 border rounded-2xl"
              >
                {priorityOptions.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                required
                rows="3"
                placeholder="Enter complaint details..."
                className="w-full p-3 border rounded-2xl"
              />
              <button
                type="submit"
                className="px-6 py-2 bg-blue-600 text-white rounded-3xl shadow hover:bg-blue-700 transition"
              >
                {editId ? "Update Complaint" : "Submit Complaint"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Assign Modal */}
      {assignModalId && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white rounded-3xl shadow-2xl p-6 w-full max-w-md relative">
            <button
              onClick={() => setAssignModalId(null)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xl font-bold"
            >&times;</button>
            <h2 className="text-2xl font-bold mb-4 text-blue-600">Assign Complaint</h2>
            <input
              type="text"
              value={selectedAssignee}
              onChange={(e) => setSelectedAssignee(e.target.value)}
              placeholder="Enter assignee name..."
              className="w-full p-3 border rounded-2xl mb-4"
            />
            <button
              onClick={async () => {
                if (!selectedAssignee) return;
                await handleAssign(assignModalId, selectedAssignee);
                setAssignModalId(null);
              }}
              className="px-6 py-2 bg-blue-600 text-white rounded-3xl shadow hover:bg-blue-700 transition"
            >
              Assign
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Complaints;
