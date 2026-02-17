const express = require("express");
const User = require("../models/Users");

const router = express.Router();

router.post("/", async (req, res)=>{
    try{
        const user = await User.create(req.body);
        res.status(201).json(user);
    }catch(err){
        res.status(400).json({
            error: err.message
        })
    }
});

router.get("/", async (req, res)=>{
    const users = await User.find();
    res.json(users);
});

router.get("/:id", async (req, res)=>{
    const user = await User.findById(req.params.id);

    if(!user){
        return res.status(404).json({
            message: "User not Found"
        });
    }

    res.json(user);
})

router.put("/:id", async (req, res)=>{
    const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, 
        {new: true, runValidators: true}
    );

    res.json(updatedUser);
});

router.delete("/:id", async (req, res)=>{
    const deleteUser = await User.findByIdAndDelete(req.params.id);

    res.json({
        message: "User Deleted",
        user: deleteUser
    })
})

module.exports = router;
