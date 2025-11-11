import mongoose, { Schema } from "mongoose";

const PredictionSchema = new Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    predictedDisease: { type: String, required: true },
    confidence: { type: Number, required: true },
    filePath: { type: String, required: true },
  },
  { timestamps: true }
);
const Prediction =
  mongoose.models.Prediction || mongoose.model("Prediction", PredictionSchema);
export default Prediction;
