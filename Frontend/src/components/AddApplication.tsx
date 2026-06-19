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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* NAVBAR */}
      <nav className="bg-white shadow-md border-b border-gray-200 sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-2.5 rounded-xl shadow-lg shadow-blue-600/20">
                <FaBriefcase className="text-xl text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent leading-tight">
                  Hamro Job
                </h1>
                <p className="text-[10px] text-gray-500 font-medium tracking-wider uppercase">
                  Market Portal
                </p>
              </div>
            </div>

            {/* Back Button */}
            <button
              onClick={handleCancel}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 group"
            >
              <FaArrowLeft className="text-sm group-hover:-translate-x-1 transition-transform" />
              <span className="font-medium">Back</span>
            </button>
          </div>
        </div>
      </nav>

      {/* FORM CONTAINER */}
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Add Job Application
          </h2>
          <p className="text-gray-500 text-sm">
            Fill in the details to track your job application
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 md:p-8 space-y-6"
        >
          {/* Company Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Company Name <span className="text-red-500">*</span>
            </label>
            <div className={`relative flex items-center border-2 rounded-xl transition-all duration-200 ${
              errors.company_name 
                ? "border-red-400 bg-red-50/50" 
                : "border-gray-200 bg-gray-50 focus-within:border-blue-400 focus-within:bg-white"
            }`}>
              <FaBuilding className={`ml-3 text-lg ${
                errors.company_name ? "text-red-400" : "text-gray-400"
              }`} />
              <input
                type="text"
                name="company_name"
                value={formData.company_name}
                onChange={handleChange}
                placeholder="Enter company name"
                className="w-full px-3 py-3 bg-transparent outline-none text-gray-700 placeholder-gray-400"
              />
            </div>
            {errors.company_name && (
              <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                <span className="text-xs">⚠️</span> {errors.company_name}
              </p>
            )}
          </div>

          {/* Job Title */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Job Title <span className="text-red-500">*</span>
            </label>
            <div className={`relative flex items-center border-2 rounded-xl transition-all duration-200 ${
              errors.job_title 
                ? "border-red-400 bg-red-50/50" 
                : "border-gray-200 bg-gray-50 focus-within:border-blue-400 focus-within:bg-white"
            }`}>
              <FaBriefcase className={`ml-3 text-lg ${
                errors.job_title ? "text-red-400" : "text-gray-400"
              }`} />
              <input
                type="text"
                name="job_title"
                value={formData.job_title}
                onChange={handleChange}
                placeholder="Enter job title"
                className="w-full px-3 py-3 bg-transparent outline-none text-gray-700 placeholder-gray-400"
              />
            </div>
            {errors.job_title && (
              <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                <span className="text-xs">⚠️</span> {errors.job_title}
              </p>
            )}
          </div>

          {/* Job Type & Status - Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Job Type
              </label>
              <div className="relative border-2 border-gray-200 bg-gray-50 rounded-xl transition-all duration-200 focus-within:border-blue-400 focus-within:bg-white">
                <FaClock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
                <select
                  name="job_type"
                  value={formData.job_type}
                  onChange={handleChange}
                  className="w-full px-3 pl-10 py-3 bg-transparent outline-none text-gray-700 rounded-xl appearance-none cursor-pointer"
                >
                  {jobTypes.map((type) => (
                    <option key={type} value={type} className="py-2">
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Status
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 bg-gray-50 rounded-xl outline-none text-gray-700 transition-all duration-200 focus:border-blue-400 focus:bg-white appearance-none cursor-pointer"
              >
                {statusOptions.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Applied Date */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Applied Date <span className="text-red-500">*</span>
            </label>
            <div className={`relative flex items-center border-2 rounded-xl transition-all duration-200 ${
              errors.applied_date 
                ? "border-red-400 bg-red-50/50" 
                : "border-gray-200 bg-gray-50 focus-within:border-blue-400 focus-within:bg-white"
            }`}>
              <FaCalendarAlt className={`ml-3 text-lg ${
                errors.applied_date ? "text-red-400" : "text-gray-400"
              }`} />
              <input
                type="date"
                name="applied_date"
                value={formData.applied_date}
                onChange={handleChange}
                className="w-full px-3 py-3 bg-transparent outline-none text-gray-700"
              />
            </div>
            {errors.applied_date && (
              <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                <span className="text-xs">⚠️</span> {errors.applied_date}
              </p>
            )}
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Notes
            </label>
            <div className="relative border-2 border-gray-200 bg-gray-50 rounded-xl transition-all duration-200 focus-within:border-blue-400 focus-within:bg-white">
              <FaStickyNote className="absolute left-3 top-3 text-gray-400 text-lg" />
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={4}
                placeholder="Add any additional notes about this application..."
                className="w-full px-3 pl-10 py-3 bg-transparent outline-none text-gray-700 placeholder-gray-400 resize-none rounded-xl"
              />
            </div>
          </div>

          {/* BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t-2 border-gray-100">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-blue-400 disabled:to-blue-400 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-blue-600/20 hover:shadow-blue-600/30 disabled:cursor-not-allowed"
            >
              <FaSave className="text-sm" />
              {loading ? "Saving..." : "Save Application"}
            </button>

            <button
              type="button"
              onClick={handleCancel}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-all duration-200"
            >
              <FaTimes className="text-sm" />
              Cancel
            </button>
          </div>
        </form>

        {/* Tips Section */}
        <div className="mt-6 p-5 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl">
          <h3 className="text-sm font-semibold text-blue-800 mb-2 flex items-center gap-2">
            <span className="text-lg">💡</span> Tips
          </h3>
          <ul className="text-sm text-blue-700 space-y-1.5">
            <li className="flex items-start gap-2">
              <span className="text-blue-400">•</span>
              Add the company name and job title exactly as they appear in the job posting
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-400">•</span>
              Keep notes about the application status and any follow-up actions
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-400">•</span>
              Update the status as you progress through the interview process
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AddApplication;