const mongoose = require('mongoose');
// const ParentTopic = require('../models/ParentTopic.js') //not required, cause ref already handles it
const subtopicschema = mongoose.Schema(
    {
        subtopicName : {type : String, required : true},
        subtopicDesc : {type : String, required : true},
        difficulty : {type : String, enum : ['easy', 'medium', 'hard']},
        isCompleted : {type : Boolean, default : false},
        parentTopicId : {type : mongoose.Schema.Types.ObjectId, ref:'ParentTopic', required:true}
    },{
        timestamps : true
    }
)
module.exports = mongoose.model('SubTopic', subtopicschema);