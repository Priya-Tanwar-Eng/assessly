import mongoose from "mongoose";
import Assessment from "../models/assessment.model.js";
import Question from "../models/question.model.js";

export const createQuestion = async (req,res)=>{
    try {
        let {question,options,answer} = req.body;
        let assessmentId  = req.params.assessmentId;
        let teacherId = req.user.id

        if(!mongoose.Types.ObjectId.isValid(assessmentId)){
            return res.status(400).json({
                message: "Invalid assessment ID"
            });
        }

        if(typeof question !== "string" || !Array.isArray(options) || typeof answer !== "string"){
            return res.status(400).json({
                message: "Invalid question data"
            });
        }

        if (!options.every(option => typeof option === "string")) {
            return res.status(400).json({
                message: "Invalid question data"
            });
        }

        question = question.trim()
        options = options.map(option => option.trim())
        answer = answer.trim()
        
        if(!question || options.length !== 4 ||!answer || !options.includes(answer)){
            return res.status(400).json({
                message: "Invalid question data"
            });
        }

        let assessment = await Assessment.findOne({_id:assessmentId,teacherId})

        if(!assessment){
            return res.status(404).json({
                message:"Assessment not found"
            })
        }

        let questionData = await Question.create({assessmentId,question,options,answer})

        return res.status(201).json({
            message:"Question create successfully",
            questionData
        })

    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        });
    }
}


export const getQuestionsByAssessmentId = async (req,res)=>{
    try {
        let assessmentId = req.params.assessmentId;
        let userId = req.user.id;
        let userRole = req.user.role;

        if(!mongoose.Types.ObjectId.isValid(assessmentId)){
            return res.status(400).json({
                message: "Invalid assessment ID"
            });
        }

        let assessment = await Assessment.findById(assessmentId);

        if(!assessment){
            return res.status(404).json({
                message:"Assessment not found"
            })
        }

        if(userRole === "teacher" && assessment.teacherId.toString() !== userId){
            return res.status(403).json({
                message:"You are not authorized to access this assessment"
            })
        }

        let questions = await Question.find({assessmentId}).select("-answer");

        return res.status(200).json({
            questions
        })

    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        });
    }
}

export const updateQuestion = async (req,res)=>{
    try {
        let {question,options,answer} = req.body;
        const questionId = req.params.questionId;
        const assessmentId = req.params.assessmentId;
        const teacherId =req.user.id

        // console.log(options)

        if(!mongoose.Types.ObjectId.isValid(questionId)){
            return res.status(400).json({
                message: "Invalid question ID"
            });
        }

        if(!mongoose.Types.ObjectId.isValid(assessmentId)){
            return res.status(400).json({
                message: "Invalid assessment ID"
            });
        }

        if(question === undefined && options === undefined && answer === undefined){
            return res.status(400).json({
                message: "No data to update"
            });
        }

        if (
            question !== undefined &&
            (typeof question !== "string" || !question.trim())
        ) {
            return res.status(400).json({
                message: "Invalid question data"
            });
        }

        if (options !== undefined && (!Array.isArray(options) || options.length !== 4 || !options.every(option => typeof option === "string" && option.trim()))) {
            return res.status(400).json({
                message: "Invalid question data"
            });
        }

        if (
            answer !== undefined &&
            (typeof answer !== "string" || !answer.trim())
        ) {
            return res.status(400).json({
                message: "Invalid question data"
            });
        }

        
        let assessment = await Assessment.findOne({_id:assessmentId,teacherId});
        
        if(!assessment){
            return res.status(404).json({
                message:"Assessment not found"
            })
        }
        
        let questionData = await Question.findOne({_id:questionId,assessmentId})
        
        if(!questionData){
            return res.status(404).json({
                message:"Question not found"
            })
        }

        let updatedOptions = options !== undefined
            ? options.map(option => option.trim())
            : questionData.options;

        let updatedAnswer = answer !== undefined
            ? answer.trim()
            : questionData.answer;

        if (!updatedOptions.includes(updatedAnswer)) {
            return res.status(400).json({
                message: "Answer must be one of the options"
            });
        }

        if (new Set(updatedOptions).size !== updatedOptions.length) {
            return res.status(400).json({
                message: "Duplicate options are not allowed"
            });
        }
        

        if(question !== undefined) questionData.question = question.trim();
        if(options !== undefined) questionData.options = updatedOptions;
        if(answer !== undefined) questionData.answer = updatedAnswer;

        await questionData.save();

        return res.status(200).json({
            message:"Question updated successfully",
            questionData
        })

    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        }); 
    }
}

export const deleteQuestion = async (req,res)=>{
    try {
        const questionId = req.params.questionId;
        const assessmentId = req.params.assessmentId;
        const teacherId =req.user.id

        if(!mongoose.Types.ObjectId.isValid(questionId)){
            return res.status(400).json({
                message: "Invalid question ID"
            });
        }

        if(!mongoose.Types.ObjectId.isValid(assessmentId)){
            return res.status(400).json({
                message: "Invalid assessment ID"
            });
        }

        let assessment = await Assessment.findOne({_id:assessmentId,teacherId});
        
        if(!assessment){
            return res.status(404).json({
                message:"Assessment not found"
            })
        }
        
        let questionData = await Question.findOne({_id:questionId,assessmentId})
        
        if(!questionData){
            return res.status(404).json({
                message:"Question not found"
            })
        }

        await questionData.deleteOne();
        
        return res.status(200).json({
            message:"Question deleted successfully"
        })

    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        }); 
    }
}