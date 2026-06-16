const express = require("express");
const router = express.Router();

const Student = require("../models/Student");


// Display All Students

router.get("/", async(req,res)=>{

    try{

        const students = await Student.find();

        res.json(students);

    }catch(error){

        res.status(500).json(error);

    }

});


// Add Student

router.post("/", async(req,res)=>{

    try{

        const student = new Student(req.body);

        await student.save();

        res.status(201).json(student);

    }catch(error){

        res.status(500).json(error);

    }

});


// Update Student

router.put("/:id", async(req,res)=>{

    try{

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        );

        res.json(student);

    }catch(error){

        res.status(500).json(error);

    }

});


// Delete Student

router.delete("/:id", async(req,res)=>{

    try{

        await Student.findByIdAndDelete(req.params.id);

        res.json({
            message:"Student Deleted"
        });

    }catch(error){

        res.status(500).json(error);

    }

});

module.exports = router;