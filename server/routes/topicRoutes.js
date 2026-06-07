const express = require('express');
const topic_router = express.Router();
const errorHandler = require('../middlewares/errrorHandler.js');
const ParentTopic = require('../models/ParentTopic.js');
const mongoose = require('mongoose');
//@route GET http://localhost:3000/rev/topics
//@desc Get all topics
//@access public
topic_router.get('/topics', async(req, res) => {
    try{
        const getAllData = await ParentTopic.find();
        if(!getAllData || getAllData.length === 0){
            return res.status(404).json({error : "No data found."});
        }
        return res.status(200).json({message : "Parent topics fetched successfully.",result:getAllData})
    }
    catch(error){
        console.log("Error1-",error);
        return res.status(500).json({message: 'Internal Server error'});
    }
});


//@route GET by ID http://localhost:3000/rev/topics/:parentID
//@desc getting topics by ID
//@access public
topic_router.get("/topics/:parentID", async(req,res) =>{
    const {parentID} = req.params
    if(!topicId) return res.status(404).json({error : "ID not found."})
    if(!mongoose.Types.ObjectId.isValid(parentID)){
        return res.status(400).json({error: "Invalid ID format."})
    }
    try{
        const getData = await ParentTopic.findById(req.params.parentID);
        if(!getData){
            return res.status(404).json({error : "Data not found."})
        }
        return res.status(200).json({message : "Parent Topic fetched.", result : getData});

    }
    catch(error){
        console.log("Error2-", error)
        return res.status(500).json({message : error.message})
    }
})

//@route POST http://localhost:3000/rev/topics
//@desc for creating new parent topics
//@access private
topic_router.post("/topics", async(req,res) =>{
    const { topicName, topicDesc, category } = req.body;
    try{
        if(!topicDesc?.trim() || !topicName?.trim() || !category?.trim()){
            return res.status(400).json({error : "All fields are mandatory."})
        }
        const newarr = ['frontend', 'backend', 'devops', 'database', 'enterprise', 'others'];
        if(!newarr.map(val => val.trim().toLowerCase()).includes(category.trim().toLowerCase())){
            return res.status(400).json({error : `Invalid Value. Allowed values are ${newarr.join(", ")}`})
        }

        // if(topicName.trim().length == 0 || topicDesc.trim().length == 0 ){
        //     return res.status(400).json({error : "No spaces or empty body allowed."})
        // }
        if(topicName.trim().length <0 || topicName.trim().length > 100){
            return res.status(400).json({error : "Topic Name should be between 1 to 100 characters."})
        }

        const normalize = str => str.trim().toLowerCase().replace(/\s\W+/g, "");
        const topicNamecheck = normalize(topicName);

        const newtopic = new ParentTopic({topicName, topicDesc, category, normalizeTopicName : topicNamecheck})
        await newtopic.save();

        return res.status(201).json({message: "New Topic Added. ", result : newtopic});

    }
    catch(error){
        console.log("Error3-", error);
        if(error.code === 11000){
             return res.status(400).json({ error: "Topic name already exists." });
        }
        return res.status(500).json({error : error.message});
    }
})


//@route PUT http://localhost:3000/rev/topics/:parentID
//@desc for updating any parent topic
//@access Private
topic_router.put("/topics/:parentID", async(req, res) => {
    const { parentID } = req.params;

    if(!parentID || !mongoose.Types.ObjectId.isValid(parentID)) {
        return res.status(400).json({ error: "Invalid ID format." });
    }

    if(!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ error: "No fields provided to update." });
    }

    const { topicName, topicDesc, category } = req.body;
    try {
        const getData = await ParentTopic.findById(parentID);
        if(!getData) {
            return res.status(404).json({ error: "Data not found for this ID." });
        }

        if(topicName) {
            if(topicName.trim().length < 1 || topicName.trim().length > 100) {
                return res.status(400).json({ error: "Topic name should be between 1-100 characters." });
            }
            const normalize = str => str.trim().replace(/\s+/g, "").toLowerCase();
            const normalizedNewName = normalize(topicName);
            if(normalizedNewName !== getData.normalizeTopicName) {
                const duplicate = await ParentTopic.findOne({ normalizeTopicName: normalizedNewName });
                if(duplicate) {
                    return res.status(400).json({ error: "Topic name already exists." });
                }
            }
            req.body.normalizeTopicName = normalizedNewName;
        }

        if(topicDesc && (topicDesc.trim().length < 1 || topicDesc.trim().length > 500)) {
            return res.status(400).json({ error: "Topic description should be between 1-500 characters." });
        }

        if(category) {
            const categoryarr = ['frontend', 'backend', 'devops', 'database', 'enterprise', 'others'];
            if(!categoryarr.includes(category.trim().toLowerCase())) {
                return res.status(400).json({ error: `Invalid category. Allowed values are ${categoryarr.join(", ")}.` });
            }
        }

        const updatedata = await ParentTopic.findByIdAndUpdate(
            parentID,
            { $set: req.body },
            { returnDocument: 'after', runValidators: true }
        );
        return res.status(200).json({ message: "Topic updated successfully.", result: updatedata });
    }
    catch(error) {
        console.log("Error4-", error);
        if(error.code === 11000) {
            return res.status(400).json({ error: "Topic name already exists." });
        }
        return res.status(500).json({ error: error.message });
    }
});

//@route DELETE  http://localhost:3000/rev/topics/:parentID
//@desc for deleting any parent topic
//@access Private
topic_router.delete("/topics/:parentID", async(req,res) =>{
    const {parentID} = req.params;
    if(!parentID || !mongoose.Types.ObjectId.isValid(parentID)) return res.status(400).json({error : "Invalid ID format."})
    try{
        const check = await ParentTopic.findById(parentID);
        if(!check) return res.status(404).json({error : "Topic not found."})

        const delTopic = await ParentTopic.findByIdAndDelete(req.params.parentID);
        if(!delTopic){
            return res.status(400).json({error : "Some error occurred, please try again."})
        }
        return res.status(200).json({message : "Topic successfully deleted.", result :check.topicName});
    }
    catch(err){
        console.log("Error5-",err);
        return res.status(500).json({error: err.message});
    }
});

module.exports = topic_router;