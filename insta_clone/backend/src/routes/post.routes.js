const express = require('express');
const postController = require('../controllers/post.controller')
const multer  = require('multer')



const postRouter = express.Router()
const upload  = multer ({storage : multer.memoryStorage()})

postRouter.post('/create',upload.single('postImg'),postController.createPostController)


postRouter.get('/',postController.getPostController)

postRouter.get('/detail/:postId',postController.getDetailController)



module.exports = postRouter