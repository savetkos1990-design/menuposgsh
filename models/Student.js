const mongoose = require("mongoose");

const StudentSchema = new mongoose.Schema(
{
    name:{
        type:String,
        required:true
    },

    gender:{
        type:String
    },

    age:{
        type:Number
    },

    phone:{
        type:String
    }
},
{
    timestamps:true
}
);

module.exports = mongoose.model("Student", StudentSchema);