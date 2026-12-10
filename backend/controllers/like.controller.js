import Like from "../models/Likes.model.js";
import Post from "../models/Posts.model.js";
import User from "../models/Users.model.js";
import { getErrorMessage } from "../utils/errors.js";
import { getSinglePostsLikeDetails } from "../utils/likeDetails.js";

export const likePost = async (req, res) => {
    try {
        const userId = req.user?.id;
        const postId = req.params?.id;

        if (!userId || !postId) {
            return res.status(400).json({
                status: "Failed",
                message: "Required id not found"
            })
        }

        //check if user present on the db or not?
        const isUserPresent = await User.findById(userId);
        if (!isUserPresent) {
            return res.status(404).json({
                status: "Failed",
                message: "User not found"
            })
        }

        const isPostPresent = await Post.findById(postId);
        if (!isPostPresent) {
            return res.status(404).json({
                status: "Failed",
                message: "Post not found"
            })
        }

        //check if record already exists in db or not(if user already liked the post or not);
        const isLikePresent = await Like.findOne({
            post: postId,
            user: userId
        });

        if (!isLikePresent) {
            await Like.create({
                post: postId,
                user: userId
            });

            return res.status(201).json({
                status: "Success",
                message: "Post Liked",
                likeData: await getSinglePostsLikeDetails(postId, userId)
            })
        }

        await Like.findByIdAndDelete(isLikePresent._id);
        res.status(200).json({
            status: "Success",
            message: "Post Unliked",
            likeData: await getSinglePostsLikeDetails(postId, userId)
        });

    } catch (err) {
        //cannot like if already liked;
        //prevent duplicate key error;
        if (err.code === 11000) {
            return res.status(409).json({
                status: "Failed",
                message: "Already Liked"
            });
        }
        res.status(500).json({
            status: "Failed",
            error: getErrorMessage(err),
        })
    }
}