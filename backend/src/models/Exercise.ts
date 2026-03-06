import mongoose from "mongoose";

const ExerciseSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true
  },

  description: {
    type: String,
    required: true
  },

  instructions: {
    type: [String],
    required: true
  },

  difficulty: {
    type: String,
    enum: ["beginner", "intermediate", "advanced"],
    default: "beginner"
  },

  duration: {
    type: Number,
    default: 300
  },

  targetMuscles: {
    type: [String],
    default: []
  },

  category: {
    type: String,
    default: "strength"
  },

  equipment: {
    type: [String],
    default: []
  },

  caloriesPerMinute: {
    type: Number,
    default: 8
  },

  isActive: {
    type: Boolean,
    default: true
  }

}, { timestamps: true });

export default mongoose.model("Exercise", ExerciseSchema);