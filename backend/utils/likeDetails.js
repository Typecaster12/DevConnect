//helper function to get likes details on the posts;
import Like from "../models/Likes.model";

export const getLikesDetails = async (posts, userId) => {
    return Promise.all(
        posts.map(async (post) => {
            //fetch likes of every individual posts;
            const likesCount = Like.countDocuments({
                post: post._id
            });

            //for tracker, track if logged user liked this post or not;
            const isPostLiked = Like.exists({
                post: post._id,
                user: userId
            });

            //return these additional data along with datas defined in schema;
            return {
                ...post.toObject(),
                likesCount,
                isPostLiked: Boolean(isPostLiked)
            };
        })
    );
};