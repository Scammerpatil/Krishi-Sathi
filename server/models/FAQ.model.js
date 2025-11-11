import mongoose, { Schema } from "mongoose";

const FAQSchema = new Schema({
  question: { type: String, required: true },
  answer: [
    {
      user: { type: Schema.Types.ObjectId, ref: "User" },
      response: { type: String },
    },
  ],
});

const FAQ = mongoose.models.FAQ || mongoose.model("FAQ", FAQSchema);
export default FAQ;
