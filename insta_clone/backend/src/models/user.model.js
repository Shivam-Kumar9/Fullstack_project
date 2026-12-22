const mongoose  = require('mongoose')
 
const  userSchema =  new mongoose.Schema({
    username : {
        unique: [true,"this username already exist"],
        require: [true,'Username require'],
        type:String
    },
    email: {
         unique: [true,"This email is not available."],
        require: [true,"Email require"],
        type:String,
    },
    password : {
        require: true,
        type:String,
    },
    bio : String,
    profileImage: {
        type : String,
        default : "https://ik.imagekit.io/s1h2i3v4a5m/default-avatar-profile-icon-social-media-user-image-gray-avatar-icon-blank-profile-silhouette-vector-illustration_561158-3467.avif"
    },
    
})

const userModel = mongoose.model('user',userSchema)

module.exports = userModel