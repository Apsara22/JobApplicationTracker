import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { createApplication } from "../api/api";
import {
  FaArrowLeft,
  FaSave,
  FaTimes,
  FaBuilding,
  FaBriefcase,
  FaClock,
  FaStickyNote,
  FaCalendarAlt,
} from "react-icons/fa";

const AddApplication = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    company_name: "",
    job_title: "",
    job_type: "Full-time",
    status: "Applied",
    applied_date: "",
    notes: "",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [loading, setLoading] = useState(false);

  const jobTypes = ["Full-time", "Part-time", "Internship"];
  const statusOptions = ["Applied", "Interviewing", "Offer", "Rejected"];

  // ---------------- VALIDATION ----------------
  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.company_name.trim() || formData.company_name.length < 2) {
      newErrors.company_name = "Company name must be at least 2 characters";
    }

    if (!formData.job_title.trim()) {
      newErrors.job_title = "Job title is required";
    }

    if (!formData.applied_date) {
      newErrors.applied_date = "Applied date is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ---------------- HANDLE CHANGE ----------------
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    // clear error
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: "",
      });
    }
  };

  // ---------------- SUBMIT ----------------
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    try {
      const result = await createApplication(formData);

      if (result.success) {
        toast.success("Application created successfully ✅");

        setFormData({
          company_name: "",
          job_title: "",
          job_type: "Full-time",
          status: "Applied",
          applied_date: "",
          notes: "",
        });
      } else {
        toast.error(result.message || "Failed to create application");
      }
    } catch (error) {
      toast.error("Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // ---------------- CANCEL ----------------
  const handleCancel = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* NAVBAR */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-4 flex justify-between items-center h-16">
          <h1 className="text-xl font-bold text-blue-600">Hamro Job</h1>

          <button
            onClick={handleCancel}
            className="flex items-center gap-2 text-gray-600 hover:text-black"
          >
            <FaArrowLeft />
            Back
          </button>
        </div>
      </nav>

      {/* FORM */}
      <div className="max-w-2xl mx-auto p-6">
        <h2 className="text-2xl font-bold mb-6">Add Job Application</h2>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-lg shadow space-y-5"
        >
          {/* Company Name */}
          <div>
            <label>Company Name *</label>
            <div className="flex items-center border p-2 rounded">
              <FaBuilding className="mr-2 text-gray-400" />
              <input
                type="text"
                name="company_name"
                value={formData.company_name}
                onChange={handleChange}
                className="w-full outline-none"
              />
            </div>
            {errors.company_name && (
              <p className="text-red-500 text-sm">{errors.company_name}</p>
            )}
          </div>

          {/* Job Title */}
          <div>
            <label>Job Title *</label>
            <div className="flex items-center border p-2 rounded">
              <FaBriefcase className="mr-2 text-gray-400" />
              <input
                type="text"
                name="job_title"
                value={formData.job_title}
                onChange={handleChange}
                className="w-full outline-none"
              />
            </div>
            {errors.job_title && (
              <p className="text-red-500 text-sm">{errors.job_title}</p>
            )}
          </div>

          {/* Job Type */}
          <div>
            <label>Job Type</label>
            <select
              name="job_type"
              value={formData.job_type}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            >
              {jobTypes.map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>
          </div>

          {/* Status */}
          <div>
            <label>Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            >
              {statusOptions.map((status) => (
                <option key={status}>{status}</option>
              ))}
            </select>
          </div>

          {/* Applied Date */}
          <div>
            <label>Applied Date *</label>
            <div className="flex items-center border p-2 rounded">
              <FaCalendarAlt className="mr-2 text-gray-400" />
              <input
                type="date"
                name="applied_date"
                value={formData.applied_date}
                onChange={handleChange}
                className="w-full outline-none"
              />
            </div>
            {errors.applied_date && (
              <p className="text-red-500 text-sm">{errors.applied_date}</p>
            )}
          </div>

          {/* Notes */}
          <div>
            <label>Notes</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              rows={3}
            />
          </div>

          {/* BUTTONS */}
          <div className="flex gap-3">
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2"
            >
              <FaSave />
              {loading ? "Saving..." : "Save"}
            </button>

            <button
              type="button"
              onClick={handleCancel}
              className="bg-gray-200 px-4 py-2 rounded flex items-center gap-2"
            >
              <FaTimes />
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddApplication;