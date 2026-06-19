
export const validateApplication = (data) => {
  const {
    company_name,
    job_title,
    job_type,
    status,
    applied_date,
  } = data;

  const errors = [];

  // Company name validation
  if (!company_name || company_name.length < 2) {
    errors.push("Company name must be at least 2 characters");
  }

  // Job title
  if (!job_title) {
    errors.push("Job title is required");
  }

  // Job type validation
  const jobTypes = ["Internship", "Full-time", "Part-time"];
  if (!jobTypes.includes(job_type)) {
    errors.push("Job type must be Internship, Full-time, or Part-time");
  }

  // Status validation
  const statuses = ["Applied", "Interviewing", "Offer", "Rejected"];
  if (!statuses.includes(status)) {
    errors.push("Invalid status value");
  }

  // Date validation
  if (!applied_date) {
    errors.push("Applied date is required");
  }

  return errors;
};