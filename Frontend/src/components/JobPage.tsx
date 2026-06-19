import React, { useEffect, useState } from "react";
import { deleteApplication, getApplications, updateApplication } from "../api/api";
import toast from "react-hot-toast";
import { FaBriefcase, FaArrowLeft, FaEdit, FaTrash, FaEye } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const JobPage = () => {
    const navigate = useNavigate();
    const [jobs, setJobs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const formatDate = (date: string) => {
        return new Date(date).toISOString().split("T")[0];
    };


    const [isEditOpen, setIsEditOpen] = useState(false);
    const [selectedJob, setSelectedJob] = useState<any>(null);
    const [formData, setFormData] = useState({
        company_name: "",
        job_title: "",
        job_type: "",
        status: "",
        applied_date: "",
        notes: "",
    });

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const result = await getApplications();

                if (result.success) {
                    setJobs(result.data);
                }
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchJobs();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex justify-center items-center">
                Loading Jobs...
            </div>
        );
    }

    const handleEdit = (job: any) => {
        setSelectedJob(job);
        setFormData({
            company_name: job.company_name,
            job_title: job.job_title,
            job_type: job.job_type,
            status: job.status,
            applied_date: job.applied_date,
            notes: job.notes || "",
        });

        setIsEditOpen(true);
    };

    const handleUpdate = async () => {
        try {
            const result = await updateApplication(selectedJob.id, formData);

            if (result.success) {
                toast.success("Job updated successfully");

                setJobs((prev) =>
                    prev.map((job) =>
                        job.id === selectedJob.id ? result.data : job
                    )
                );

                setIsEditOpen(false);
            } else {
                toast.error("Update failed");
            }
        } catch (error) {
            toast.error("Something went wrong");
        }
    };

    const handleDelete = async (id: number) => {
        try {
            const result = await deleteApplication(id);

            if (result.success) {
                toast.success("Job deleted successfully");

                // remove deleted job from UI instantly
                setJobs((prev) => prev.filter((job) => job.id !== id));
            } else {
                toast.error(result.message || "Delete failed");
            }
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong");
        }
    };

    const handleBack = () => {
        navigate("/");
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Navbar */}
            <nav className="bg-white shadow-sm border-b border-gray-200">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center gap-3">
                            <div className="bg-blue-600 p-2 rounded-lg">
                                <FaBriefcase className="text-white text-xl" />
                            </div>

                            <div>
                                <h1 className="text-xl font-bold text-blue-600">
                                    Hamro Job
                                </h1>
                                <p className="text-[10px] text-gray-500 uppercase">
                                    Market Portal
                                </p>
                            </div>
                        </div>

                        {/* Back Button */}
                        <button
                            onClick={handleBack}
                            className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 group"
                        >
                            <FaArrowLeft className="text-sm group-hover:-translate-x-1 transition-transform" />
                            <span className="font-medium">Back</span>
                        </button>
                    </div>
                </div>
            </nav>

            {isEditOpen && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-lg w-full max-w-xl">

                        <h2 className="text-xl font-bold mb-4">Edit Job</h2>

                        <div className="space-y-3">

                            <input
                                className="w-full border p-2 rounded"
                                value={formData.company_name}
                                onChange={(e) =>
                                    setFormData({ ...formData, company_name: e.target.value })
                                }
                                placeholder="Company Name"
                            />

                            <input
                                className="w-full border p-2 rounded"
                                value={formData.job_title}
                                onChange={(e) =>
                                    setFormData({ ...formData, job_title: e.target.value })
                                }
                                placeholder="Job Title"
                            />

                            <select
                                className="w-full border p-2 rounded"
                                value={formData.status}
                                onChange={(e) =>
                                    setFormData({ ...formData, status: e.target.value })
                                }
                            >
                                <option>Applied</option>
                                <option>Interviewing</option>
                                <option>Offer</option>
                                <option>Rejected</option>
                            </select>

                            <input
                                type="date"
                                className="w-full border p-2 rounded"
                                value={formData.applied_date}
                                onChange={(e) =>
                                    setFormData({ ...formData, applied_date: e.target.value })
                                }
                            />

                            <textarea
                                className="w-full border p-2 rounded"
                                value={formData.notes}
                                onChange={(e) =>
                                    setFormData({ ...formData, notes: e.target.value })
                                }
                            />
                        </div>

                        <div className="flex justify-end gap-3 mt-4">

                            <button
                                onClick={() => setIsEditOpen(false)}
                                className="px-4 py-2 bg-gray-200 rounded"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleUpdate}
                                className="px-4 py-2 bg-blue-600 text-white rounded"
                            >
                                Update
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Page Header */}
            <div className="container mx-auto px-4 py-6">
                <h1 className="text-2xl font-bold text-gray-800 mb-2">
                    Jobs List
                </h1>

                <p className="text-gray-500 mb-6">
                    Total Jobs: {jobs.length}
                </p>

                {/* Table */}
                <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50 border-b">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Job Title
                                    </th>

                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Company Name
                                    </th>

                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Status
                                    </th>

                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Applied Date
                                    </th>

                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Action
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-200">
                                {jobs.map((job) => (
                                    <tr
                                        key={job.id}
                                        className="hover:bg-gray-50 transition-colors"
                                    >
                                        <td className="px-6 py-4 text-sm font-medium text-gray-800">
                                            {job.job_title}
                                        </td>

                                        <td className="px-6 py-4 text-sm text-gray-600">
                                            {job.company_name}
                                        </td>

                                        <td className="px-6 py-4 text-sm">
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${
                                                job.status === 'Applied' ? 'bg-blue-100 text-blue-700 border-blue-200' :
                                                job.status === 'Interview' ? 'bg-purple-100 text-purple-700 border-purple-200' :
                                                job.status === 'Offer' ? 'bg-green-100 text-green-700 border-green-200' :
                                                job.status === 'Rejected' ? 'bg-red-100 text-red-700 border-red-200' :
                                                'bg-gray-100 text-gray-700 border-gray-200'
                                            }`}>
                                                {job.status}
                                            </span>
                                        </td>

                                        <td className="px-6 py-4 text-sm text-gray-500">
                                            {formatDate(job.applied_date)}
                                        </td>

                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                {/* Edit Button */}
                                                <button
                                                    onClick={() => handleEdit(job)}
                                                    className="group relative inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white text-xs font-medium rounded-lg transition-all duration-200 shadow-sm hover:shadow-md hover:scale-105"
                                                >
                                                    <FaEdit className="text-xs group-hover:rotate-12 transition-transform" />
                                                    <span>Edit</span>
                                                    <span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-blue-300 rounded-full animate-pulse"></span>
                                                </button>

                                                {/* Delete Button */}
                                                <button
                                                    onClick={() => handleDelete(job.id)}
                                                    className="group relative inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white text-xs font-medium rounded-lg transition-all duration-200 shadow-sm hover:shadow-md hover:scale-105"
                                                >
                                                    <FaTrash className="text-xs group-hover:scale-110 transition-transform" />
                                                    <span>Delete</span>
                                                    <span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-red-300 rounded-full animate-pulse"></span>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {jobs.length === 0 && (
                            <div className="text-center py-10 text-gray-500">
                                No jobs found
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default JobPage;