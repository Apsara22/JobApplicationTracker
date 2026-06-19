import React, { useEffect, useState } from "react";
import { getApplications, updateApplication } from "../api/api";
import { useNavigate } from 'react-router-dom';
import toast from "react-hot-toast";
import {
  FaSearch,
  FaBell,
  FaUserCircle,
  FaBriefcase,
  FaPlus,
  FaChevronLeft,
  FaChevronRight,
  FaEye,
  FaTimes,
  FaCheckCircle,
  FaPencilAlt
} from 'react-icons/fa';

const Home = () => {
  const navigate = useNavigate();

  // Sample job data
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedJob, setSelectedJob] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5);

  const stats = [
    {
      label: "Total Applications",
      value: jobs.length,
      icon: "📊",
    },
    {
      label: "Interviews",
      value: jobs.filter((job) => job.status === "Interview").length,
      icon: "🎯",
    },
    {
      label: "Jobs",
      value: jobs.length,
      icon: "💼",
    },
    {
      label: "Pending",
      value: jobs.filter((job) => job.status === "Applied").length,
      icon: "⏳",
    },
  ];

  const getStatusColor = (status: string) => {
    const colors = {
      'Applied': 'bg-blue-100 text-blue-700 border-blue-200',
      'Interview': 'bg-purple-100 text-purple-700 border-purple-200',
      'Offer': 'bg-green-100 text-green-700 border-green-200',
      'Rejected': 'bg-red-100 text-red-700 border-red-200',
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-700 border-gray-200';
  };

  const handleAddJob = () => {
    navigate('/add-application');
  };
  
  const handleAllJobs = () => {
    navigate("/jobs");
  };
  
  const formatDate = (date: string) => {
    return new Date(date).toISOString().split("T")[0];
  };

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const result = await getApplications();

        if (result.success) {
          setJobs(result.data);
        }
      } catch (error) {
        console.error("Error fetching applications:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  //show the models
  const handleView = (job: any) => {
    setSelectedJob(job);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedJob(null);
  };

  // Handle status update from modal
const handleStatusUpdate = async (newStatus: string) => {
  if (!selectedJob) return;

  setIsUpdating(true);

  try {
    const result = await updateApplication(selectedJob.id, {
      ...selectedJob,
      status: newStatus,
    });

    if (result.success) {
      toast.success("Status updated!");

      // ✅ Update JOB LIST (IMPORTANT)
      setJobs((prev) =>
        prev.map((job) =>
          job.id === selectedJob.id
            ? { ...job, status: newStatus }
            : job
        )
      );

      // update modal selected job
      setSelectedJob((prev: any) => ({
        ...prev,
        status: newStatus,
      }));
    }
  } catch (error) {
    toast.error("Update failed");
  } finally {
    setIsUpdating(false);
  }
};

  // filter code
  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.job_title.toLowerCase().includes(search.toLowerCase()) ||
      job.company_name.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "" || job.status === statusFilter;

    const jobDate = new Date(job.applied_date);
    const today = new Date();

    let matchesDate = true;

    if (dateFilter === "1day") {
      matchesDate =
        (today.getTime() - jobDate.getTime()) / (1000 * 3600 * 24) <= 1;
    } else if (dateFilter === "1week") {
      matchesDate =
        (today.getTime() - jobDate.getTime()) / (1000 * 3600 * 24) <= 7;
    } else if (dateFilter === "1month") {
      matchesDate =
        (today.getTime() - jobDate.getTime()) / (1000 * 3600 * 24) <= 30;
    } else if (dateFilter === "3months") {
      matchesDate =
        (today.getTime() - jobDate.getTime()) / (1000 * 3600 * 24) <= 90;
    }

    return matchesSearch && matchesStatus && matchesDate;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredJobs.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentJobs = filteredJobs.slice(indexOfFirstItem, indexOfLastItem);

  // Reset to page 1 whenever filters/search change
  useEffect(() => {
    setCurrentPage(1);
  }, [search, statusFilter, dateFilter]);

  const goToPage = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  const getPageNumbers = () => {
    const pages: number[] = [];
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Simple Navbar */}
      <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">

            {/* Logo Section */}
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <FaBriefcase className="text-xl text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-blue-600 leading-tight">
                  Hamro Job
                </h1>
                <p className="text-[10px] text-gray-500 font-medium tracking-wider uppercase">
                  Market Portal
                </p>
              </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-2">
              {/* Search Bar */}
              <div className="relative hidden md:block">
                <input
                  type="text"
                  placeholder="Search jobs..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-56 px-4 py-1.5 pl-9 bg-gray-100 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200"
                />
                <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
              </div>

              {/* Search Icon - Mobile */}
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors md:hidden">
                <FaSearch className="text-gray-600 text-lg" />
              </button>

              {/* Notification Bell */}
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative">
                <FaBell className="text-gray-600 text-lg" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
              </button>

              {/* Add Job Button */}
              <button
                onClick={handleAddJob}
                className="hidden md:flex items-center gap-2 px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors shadow-sm"
              >
                <FaPlus className="text-xs" />
                Add Job
              </button>

              {/* Profile */}
              <button className="p-1 hover:opacity-80 transition-opacity">
                <FaUserCircle className="text-2xl text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Container */}
      <div className="container mx-auto px-4 py-6">

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Job Tracker Portal</h1>
          <p className="text-gray-500 text-sm">Manage your job applications efficiently</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-xs font-medium uppercase tracking-wider">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-800 mt-1">{stat.value}</p>
                </div>
                <span className="text-2xl">{stat.icon}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

            {/* Left Side - Search & Filters */}
            <div className="flex flex-col md:flex-row gap-3 flex-1">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Search jobs, companies..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200"
                />
              </div>

              {/* Status filter */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-400"
              >
                <option value="">All Status</option>
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Offer">Offer</option>
                <option value="Rejected">Rejected</option>
              </select>

              {/* Date Filter */}
              <select
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-400"
              >
                <option value="">Date Posted</option>
                <option value="1day">Last 1 Day</option>
                <option value="1week">Last 1 Week</option>
                <option value="1month">Last 1 Month</option>
                <option value="3months">Last 3 Months</option>
              </select>
            </div>

            {/* Right Side */}
            <div>
              <button
                onClick={handleAllJobs}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors shadow-sm"
              >
                All Jobs
              </button>
            </div>

          </div>
        </div>

        {/* Job Listings */}
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Job Title</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Company</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date Applied</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {currentJobs.map((job) => (
                  <tr key={job.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-sm font-medium text-gray-800">
                      {job.job_title}
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-600">
                      {job.company_name}
                    </td>

                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(job.status)}`}>
                        {job.status}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-500">
                      {formatDate(job.applied_date)}
                    </td>

                    <td className="px-6 py-4">
                      {/* Improved View Button */}
                      <button
                        onClick={() => handleView(job)}
                        className="group relative inline-flex items-center gap-1.5 px-4 py-1.5 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white text-xs font-medium rounded-lg transition-all duration-200 shadow-sm hover:shadow-md hover:scale-105"
                      >
                        <FaEye className="text-xs group-hover:scale-110 transition-transform" />
                        <span>View</span>
                        <span className="absolute -top-1 -right-1 w-2 h-2 bg-blue-300 rounded-full animate-pulse"></span>
                      </button>
                    </td>
                  </tr>
                ))}

                {currentJobs.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-sm text-gray-500">
                      No applications found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination Controls */}
          {filteredJobs.length > 0 && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-6 py-4 border-t border-gray-200">
              <p className="text-sm text-gray-500">
                Showing <span className="font-medium text-gray-700">{indexOfFirstItem + 1}</span>
                {" "}-{" "}
                <span className="font-medium text-gray-700">
                  {Math.min(indexOfLastItem, filteredJobs.length)}
                </span>
                {" "}of{" "}
                <span className="font-medium text-gray-700">{filteredJobs.length}</span> results
              </p>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => goToPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <FaChevronLeft className="text-xs" />
                </button>

                {getPageNumbers().map((page) => (
                  <button
                    key={page}
                    onClick={() => goToPage(page)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${currentPage === page
                        ? "bg-blue-600 text-white"
                        : "text-gray-600 hover:bg-gray-100 border border-gray-200"
                      }`}
                  >
                    {page}
                  </button>
                ))}

                <button
                  onClick={() => goToPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <FaChevronRight className="text-xs" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="px-4 py-2.5 bg-white border border-gray-200 rounded-lg hover:border-blue-400 hover:shadow-sm transition-all text-center text-sm text-gray-700 font-medium">
            📅 View Calendar
          </button>
          <button className="px-4 py-2.5 bg-white border border-gray-200 rounded-lg hover:border-blue-400 hover:shadow-sm transition-all text-center text-sm text-gray-700 font-medium">
            📈 Analytics
          </button>
          <button className="px-4 py-2.5 bg-white border border-gray-200 rounded-lg hover:border-blue-400 hover:shadow-sm transition-all text-center text-sm text-gray-700 font-medium">
            📝 Export Data
          </button>
        </div>
      </div>

      {/* Improved Modal */}
      {showModal && selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Blur Background */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200"
            onClick={closeModal}
          ></div>

          {/* Card */}
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 p-6 animate-in slide-in-from-bottom-4 duration-300">
            {/* Header */}
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 rounded-lg">
                  <FaBriefcase className="text-blue-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-800">
                    Application Details
                  </h2>
                  <p className="text-xs text-gray-500">View and manage application</p>
                </div>
              </div>
              <button
                onClick={closeModal}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-400 hover:text-red-500"
              >
                <FaTimes className="text-lg" />
              </button>
            </div>

            {/* Content */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Company Name</p>
                  <p className="text-base font-semibold text-gray-800 mt-1">{selectedJob.company_name}</p>
                </div>

                <div className="col-span-2">
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Job Title</p>
                  <p className="text-base font-semibold text-gray-800 mt-1">{selectedJob.job_title}</p>
                </div>

                <div>
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Job Type</p>
                  <p className="text-sm font-medium text-gray-700 mt-1">{selectedJob.job_type}</p>
                </div>

                <div>
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Status</p>
                  <span className={`inline-block mt-1 px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(selectedJob.status)}`}>
                    {selectedJob.status}
                  </span>
                </div>

                <div className="col-span-2">
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Applied Date</p>
                  <p className="text-sm font-medium text-gray-700 mt-1">
                    {formatDate(selectedJob.applied_date)}
                  </p>
                </div>

                <div className="col-span-2">
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Notes</p>
                  <p className="text-sm text-gray-700 mt-1 bg-gray-50 p-3 rounded-lg border border-gray-100">
                    {selectedJob.notes || "No notes available"}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 pt-4 border-t border-gray-100">
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => handleStatusUpdate("Applied")}
                  disabled={isUpdating || selectedJob.status === "Applied"}
                  className="flex-1 min-w-[80px] px-3 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 text-sm font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FaCheckCircle className="inline mr-1.5 text-xs" />
                  Applied
                </button>
                <button
                  onClick={() => handleStatusUpdate("Interview")}
                  disabled={isUpdating || selectedJob.status === "Interview"}
                  className="flex-1 min-w-[80px] px-3 py-2 bg-purple-50 hover:bg-purple-100 text-purple-700 text-sm font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FaCheckCircle className="inline mr-1.5 text-xs" />
                  Interview
                </button>
                <button
                  onClick={() => handleStatusUpdate("Offer")}
                  disabled={isUpdating || selectedJob.status === "Offer"}
                  className="flex-1 min-w-[80px] px-3 py-2 bg-green-50 hover:bg-green-100 text-green-700 text-sm font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FaCheckCircle className="inline mr-1.5 text-xs" />
                  Offer
                </button>
                <button
                  onClick={() => handleStatusUpdate("Rejected")}
                  disabled={isUpdating || selectedJob.status === "Rejected"}
                  className="flex-1 min-w-[80px] px-3 py-2 bg-red-50 hover:bg-red-100 text-red-700 text-sm font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FaCheckCircle className="inline mr-1.5 text-xs" />
                  Rejected
                </button>
              </div>

              <div className="mt-3 flex justify-end">
                <button
                  onClick={closeModal}
                  className="px-6 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-lg transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;