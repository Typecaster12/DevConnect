import {
    Heart,
    MessageCircle,
    Repeat2,
    Ellipsis,
    Pencil,
    Trash2,
} from "lucide-react";
import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { likePost } from "@/Api/likePost";
import { useState } from "react";

const PostCard = ({ post, onUpdate, onDelete, accessToken }) => {
    const [syncedLikeProps, setSyncedLikeProps] = useState(() => ({
        postId: post._id,
        isPostLiked: Boolean(post.isPostLiked),
        likesCount: post.likesCount ?? 0,
    }));
    //states for post likes;
    const [isLiked, setIsLiked] = useState(syncedLikeProps.isPostLiked); //for currentLogged User, work as tracker;
    const [likeCount, setLikeCount] = useState(syncedLikeProps.likesCount); //if data is undefined or null it will make it 0, so that ui never crashes even if we get undefined or null istead of number
    const [isLiking, setIsLiking] = useState(false); //prevent from like spaming

    // console.log("post value: ", post)

    const currentLikeProps = {
        postId: post._id,
        isPostLiked: Boolean(post.isPostLiked),
        likesCount: post.likesCount ?? 0,
    };
    if (
        syncedLikeProps.postId !== currentLikeProps.postId ||
        syncedLikeProps.isPostLiked !== currentLikeProps.isPostLiked ||
        syncedLikeProps.likesCount !== currentLikeProps.likesCount
    ) {
        setSyncedLikeProps(currentLikeProps);
        setIsLiked(currentLikeProps.isPostLiked);
        setLikeCount(currentLikeProps.likesCount);
    }

    //function to handle action;
    const handleAction = async () => {
        //prevent from like spaming;
        if (isLiking) return;
        setIsLiking(true); //stop spamming if clicked once, till any success or fail

        //store the current like state before action;
        const beforeActionLike = isLiked;
        const beforeActionCount = likeCount;

        //quick ui change according to user's action;
        setIsLiked(!beforeActionLike); //if true => false
        setLikeCount(beforeActionLike ? beforeActionCount - 1 : beforeActionCount + 1);
        //fetch previous data, and if previously user liked the post, this time on action decrese the value, else inc

        //request to backend;
        try {
            const result = await likePost(post._id, accessToken);
            //if we get data, update the states;
            if(result?.likeData){
                setIsLiked(result?.likeData.isPostLiked);
                setLikeCount(result?.likeData.likesCount);
            }
        } catch (err) {
            console.error("Error while like action: ", err.message);
            setIsLiked(beforeActionLike);
            setLikeCount(beforeActionCount);
        } finally {
            setIsLiking(false);
        }
    }

    const author = post?.author?.personalInfo;
    const firstName = author?.firstName ?? "";
    const lastName = author?.lastName ?? "";

    return (
        <article className="rounded-2xl border bg-card p-5 shadow-sm transition-all duration-200 hover:shadow-md">
            <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12">
                        <AvatarImage
                            src={author?.avatar}
                            alt={`${firstName} ${lastName}`}
                        />
                        <AvatarFallback>
                            {firstName.charAt(0)}
                            {lastName.charAt(0)}
                        </AvatarFallback>
                    </Avatar>

                    <div>
                        <h3 className="font-semibold leading-none">
                            {firstName} {lastName}
                        </h3>
                        <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                            <span>{author?.username}</span>
                            <span>•</span>
                            <span>{post?.createdAt}</span>
                        </div>
                    </div>
                </div>

                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <button
                            type="button"
                            aria-label="Post options"
                            className="rounded-full p-2 transition-colors hover:bg-muted"
                        >
                            <Ellipsis className="h-5 w-5 text-muted-foreground" />
                        </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-44">
                        <DropdownMenuItem
                            className="cursor-pointer"
                            onClick={onUpdate}
                        >
                            <Pencil className="mr-2 h-4 w-4" />
                            Update Post
                        </DropdownMenuItem>
                        <DropdownMenuItem
                            className="cursor-pointer text-red-600 focus:text-red-600"
                            onClick={onDelete}
                        >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete Post
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>

            <div className="mt-5">
                <p className="whitespace-pre-wrap leading-7 text-foreground">
                    {post?.content}
                </p>
            </div>

            <div className="mt-6 flex items-center gap-8 border-t pt-4">
                <button
                    type="button"
                    onClick={handleAction}
                    aria-pressed={isLiked}
                    aria-label={`${isLiked ? "Unlike" : "Like"} post; ${likeCount} likes`}
                    className={`flex items-center gap-2 text-sm transition-colors ${
                        isLiked
                            ? "text-red-500 hover:text-red-600"
                            : "text-muted-foreground hover:text-red-500"
                    }`}
                >
                    <Heart
                        className={`h-5 w-5 ${isLiked ? "fill-current" : ""}`}
                    />
                    <span>Like</span>
                    <span>{likeCount}</span>
                </button>
                <button
                    type="button"
                    className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                    <MessageCircle className="h-5 w-5" />
                    <span>Comment</span>
                </button>
                <button
                    type="button"
                    className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                    <Repeat2 className="h-5 w-5" />
                    <span>Share</span>
                </button>
            </div>
        </article>
    );
};

export default PostCard;
