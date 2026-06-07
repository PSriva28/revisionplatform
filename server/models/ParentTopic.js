const mongoose = require('mongoose');

const parentTopicSchema = mongoose.Schema(
    {
        topicName : {type : String, required : true, unique:true },
        topicDesc : {type : String, required : true },
        category : {type : String, required: true, enum:['frontend', 'backend', 'devops', 'database', 'enterprise', 'others'], lowercase : true},
        icon : {type : String},
        accentColor  : {type : String},
        totalSubTopics : {type: Number, required : true, default: 0},
        completedSubTopics : {type: Number, required : true, default: 0},
        normalizeTopicName : {type:String, unique:true, lowercase : true, trim : true}
    },
    {
        timestamps : true
    }
)

module.exports = mongoose.model('ParentTopic', parentTopicSchema);