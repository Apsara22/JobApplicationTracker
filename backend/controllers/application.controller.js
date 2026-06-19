import { pool } from "../database/db.js";
import { validateApplication } from "../validations/application.validation.js";

// CREATE APPLICATION
export const createApplication = async (req, res) => {
  try {
    const errors = validateApplication(req.body);

    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        errors,
      });
    }

    const {
      company_name,
      job_title,
      job_type,
      status,
      applied_date,
      notes,
    } = req.body;

    const result = await pool.query(
      `INSERT INTO applications 
      (company_name, job_title, job_type, status, applied_date, notes)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *`,
      [
        company_name,
        job_title,
        job_type,
        status,
        applied_date,
        notes || null,
      ]
    );

    res.status(201).json({
      success: true,
      message: "Application created successfully",
      data: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET ALL APPLICATIONS
export const getAllApplications = async (req, res) => {
  try {
    const { status } = req.query;

    let query = "SELECT * FROM applications";
    const values = [];

    // Optional filter by status
    if (status) {
      query += " WHERE status = $1";
      values.push(status);
    }

    query += " ORDER BY created_at DESC";

    const result = await pool.query(query, values);

    res.status(200).json({
      success: true,
      count: result.rows.length,
      data: result.rows,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE APPLICATION
export const updateApplication = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      company_name,
      job_title,
      job_type,
      status,
      applied_date,
      notes,
    } = req.body;

    // Check if record exists
    const existing = await pool.query(
      "SELECT * FROM applications WHERE id = $1",
      [id]
    );

    if (existing.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    // Update query
    const result = await pool.query(
      `UPDATE applications
       SET
         company_name = COALESCE($1, company_name),
         job_title = COALESCE($2, job_title),
         job_type = COALESCE($3, job_type),
         status = COALESCE($4, status),
         applied_date = COALESCE($5, applied_date),
         notes = COALESCE($6, notes),
         updated_at = CURRENT_TIMESTAMP
       WHERE id = $7
       RETURNING *`,
      [
        company_name,
        job_title,
        job_type,
        status,
        applied_date,
        notes,
        id,
      ]
    );

    res.status(200).json({
      success: true,
      message: "Application updated successfully",
      data: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// DELETE APPLICATION
export const deleteApplication = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if application exists
    const existing = await pool.query(
      "SELECT * FROM applications WHERE id = $1",
      [id]
    );

    if (existing.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    // Delete query
    await pool.query(
      "DELETE FROM applications WHERE id = $1",
      [id]
    );

    res.status(200).json({
      success: true,
      message: "Application deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};