const express = require('express')
const multer = require('multer')
const uploadFile = require('./services/storage.service')
const postModel = require('./models/post.model')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

const upload = multer({storage: multer.memoryStorage()})


app.post('/create-post', upload.single('image'), async (req, res) => {
    try {
        // console.log(req.body);
        // console.log(req.file);

        if (!req.file || !req.file.buffer) {
            return res.status(400).json({
                message: 'Image file is required (field name: image)'
            });
        }

        const result = await uploadFile(req.file.buffer);

        const post = await postModel.create({
            image: result.url,
            caption: req.body.caption
        });

        return res.status(201).json({
            message: 'post created successfully',
            post
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: 'Failed to create post',
            error: err?.message || String(err)
        });
    }
});

app.get('/posts',async (req,res)=>{
    const post = await postModel.find()

    return res.status(200).json({
        message: 'post fetched successfully',
        post
    })
})
module.exports = app
