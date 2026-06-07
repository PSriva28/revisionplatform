const mongoose = require('mongoose');

const topicinfoSchema = mongoose.Schema({
    title : {type:String, required : true},
    body : {type : String, required : true},
    codesnippets : [{language : {type : String},
                    code : {type : String}}],
    readTime : {type : Number},
    images : [{type : String}],
    parentSubTopicId : {type : mongoose.Schema.Types.ObjectId, ref : 'SubTopic', required : true}
    },
    {
        timestamps : true
    })

module.exports = mongoose.model('TopicDetails', topicinfoSchema)