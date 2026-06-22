const BASE_URL = "http://localhost:3000/applications";

// CREATE APPLICATION
export const createApplication = async (data) => {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return response.json();
};


// GET ALL APPLICATIONS
export const getApplications = async () => {
  const response = await fetch(BASE_URL);
  return response.json();
};

// UPDATE APPLICATION
export const updateApplication = async (id, data) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return response.json();
};


// DELETE APPLICATION
export const deleteApplication = async (id) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });

  return response.json();
};