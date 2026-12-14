//helper function to get likes details on the posts;
import Like from "../models/Likes.model.js";

//it accepts posts array(list of posts on logged user's feed);
export const getLikesDetails = async (posts, userId) => {
    return Promise.all(
        posts.map(async (post) => {
            //fetch likes of every individual posts;
            const likesCount = await Like.countDocuments({
                post: post._id
            });

            //for tracker, track if logged user liked this post or not;
            const isPostLiked = await Like.exists({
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

//this helper function only responsible for single posts' like detailss
export const getSinglePostsLikeDetails = async (postId, userId) => {
    const likesCount = await Like.countDocuments({
        post: postId
    });

    const isPostLiked = await Like.exists({
        post: postId,
        user: userId
    });

    return {
        likesCount,
        isPostLiked: Boolean(isPostLiked)
    }
}