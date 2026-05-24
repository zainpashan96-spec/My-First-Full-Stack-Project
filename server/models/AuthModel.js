import mongoose from "mongoose";

const AuthSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
  },
  password: {
    type: String,
  },
  // role : {}
})

export default mongoose.model("UserAuth", AuthSchema);