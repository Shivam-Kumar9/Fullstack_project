const mongoose = require('mongoose');


const  postSchema = new mongoose.Schema({
    caption : {
        type : String,
        require : [true,"Caption needed for post."]
    },
    postUrl : {
        type : String
    },
    user : {
        ref : 'user',
        type : mongoose.Schema.Types.ObjectId
    }

})

const  postModel  = mongoose.model('post',postSchema);

module.exports = postModel 