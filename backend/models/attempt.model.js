import mongoose from "mongoose";

const attemptSchema = new mongoose.Schema(
    {
        assessmentId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Assessment",
            required: true
        },

        studentId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        score: {
            type: Number,
            required: true
        }
    },
    {
        timestamps: true
    }
);

const Attempt = mongoose.model("Attempt", attemptSchema);

export default Attempt;

