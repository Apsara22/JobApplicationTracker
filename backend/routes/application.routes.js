import express from "express";
import { createApplication,deleteApplication,getAllApplications, updateApplication } from "../controllers/application.controller.js";

const router = express.Router();

// CREATE
router.post("/", createApplication);

// GET ALL
router.get("/", getAllApplications);

// UPDATE
router.patch("/:id", updateApplication);


// DELETE
router.delete("/:id", deleteApplication);


export default router;