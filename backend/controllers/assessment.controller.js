import Assessment from "../models/assessment.model.js";
import mongoose from "mongoose";

export const createAssessment = async (req, res) => {
    try {
        let { title } = req.body;
        let teacherId = req.user.id;

        if (!title || !title.trim()) {
            return res.status(400).json({
                message: "Title is required"
            });
        }

        title = title.trim();

        let assessment = await Assessment.create({
            title,
            teacherId
        });

        res.status(201).json({
            message: "Assessment created successfully",
            assessment
        });

    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        });
    }
};

export const getAssessmentById = async (req, res) => {
    try {
        let id = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid assessment ID"
            });
        }

        let assessment = await Assessment.findById(id);
        if (!assessment) {
            return res.status(404).json({
                message: "Assessment not found"
            });
        }
        res.status(200).json({
            assessment
        });
    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        });
    }
}

export const updateAssessmentById = async (req, res) => {
    try {
        let id = req.params.id;
        let { title } = req.body;
        let teacherId = req.user.id;

        if (!title || !title.trim()) {
            return res.status(400).json({
                message: "Title is required"
            });
        }

        title = title.trim();

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid assessment ID"
            });
        }

        let assessment = await Assessment.findOneAndUpdate(
            { _id: id, teacherId },
            { title },
            { new: true, runValidators: true }
        );

        if (!assessment) {
            return res.status(404).json({
                message: "Assessment not found"
            });
        }

        res.status(200).json({
            message: "Assessment updated successfully",
            assessment
        });

    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        });
    }
}


export const deleteAssessmentById = async (req, res) => {
    try {
        let id = req.params.id;
        let teacherId = req.user.id;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid assessment ID"
            });
        }

        let assessment = await Assessment.findOneAndDelete({ _id: id, teacherId });

        if (!assessment) {
            return res.status(404).json({
                message: "Assessment not found"
            });
        }

        res.status(200).json({
            message: "Assessment deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        });
    }
}
