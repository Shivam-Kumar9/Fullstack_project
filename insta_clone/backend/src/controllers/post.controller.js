const postModel = require("../models/post.model");
const ImageKit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");
const jwt = require("jsonwebtoken");
const { post } = require("../routes/post.routes");

const createPostController = async (req, res) => {
  //   console.log(req.body, "***this is body**", req.file, "controller");
  const usertoken = req.cookies.token;

  if (!usertoken) {
    return res.status(404).json({
      message: "Token not provided, unauthorised acess",
      data: savedPost,
    });
  }
   
   let decoded = null
  try {
      decoded = jwt.verify(usertoken, process.env.JWT_SECRET_KEY);
  } catch (error) {
    res.status(401).json({
        message : "token invalid or expired ,Kindly login again"
    })
  }

  const client = new ImageKit();
  const postImgData = await client.files.upload({
    file: await toFile(req.file.buffer, req.file.originalname),
    folder:"insta_clone",
    fileName: "Post",
  });

 
  const savedPost = await postModel.create({
    caption: req.body.caption,
    postUrl: postImgData.url,
    user: decoded.id,
  });

  console.log(Object.keys(require("@imagekit/nodejs")));
  res.status(201).json({
    message: "post created sucessfully",
    data: savedPost,
  });
};


const getPostController = async(req,res) => {

  const token = req.cookies.token
  let decoded
try {
      decoded  = jwt.verify(token,process.env.JWT_SECRET_KEY)
  
} catch (error) {
  return res.status(401).json({
    message : 'Token exipired or invalid, Kindly re-login!'
  })
}
  const posts = await postModel.find({user :decoded.id})

   res.status(200).json({
    message : 'post fetched sucessfully',
    posts
   })

}

const getDetailController = async(req,res) => {
  
  const postId = req.params.postId
   const token = req.cookies.token
  let decoded
try {
      decoded  = jwt.verify(token,process.env.JWT_SECRET_KEY)
  
} catch (error) {
  return res.status(401).json({
    message : 'Token exipired or invalid, Kindly re-login!'
  })
}

 const userPost = await postModel.findById(postId)
 if (!userPost) {
  return res.status(404).json({ message: 'Post not found' })
}
  
//  console.log(userPost);
 const  postOwnersame = decoded.id === userPost.user.toString()

 console.log(postOwnersame);
 if(!postOwnersame){
   return res.status(401).json({
    message :"this is not your post"
   })
 }

 
   res.status(200).json({
    message : 'check user detail sucessfully',
     userPost
   })

}

module.exports = { createPostController , getPostController, getDetailController };
