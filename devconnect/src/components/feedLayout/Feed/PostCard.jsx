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
import { useState } from "react";

const PostCard = ({ post, onUpdate, onDelete }) => {
    //states for post likes;
    const [isLiked, setIsLiked] = useState(Boolean(post.isPostLiked));
    const [likeCount, setLikeCount] = useState(post.likeCount ?? 0); //if data is undefined or null it will make it 0, so that ui never crashes even if we get undefined or null istead of number
    const [isLiking, setIsLiking] = useState(false); //prevent from like spaming

    console.log(post);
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
                    className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                    <Heart className="h-5 w-5" />
                    <span>Like</span>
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
