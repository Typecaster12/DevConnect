import { useState } from "react";
import DeletePostDialog from "@/components/DialogBoxes/DeletePostDialog";
import UpdatePostDialog from "@/components/DialogBoxes/UpdatePostDialog";
import PostCard from "./PostCard";

const FeedList = ({ posts, onDeleteUserPost, onUpdateUserPost, accessToken }) => {
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [selectedPostId, setSelectedPostId] = useState(null);
    const [updateDialogOpen, setUpdateDialogOpen] = useState(false);
    const [selectedPost, setSelectedPost] = useState(null);

    return (
        <div className="space-y-5">
            {posts?.map((post) => (
                <PostCard
                    key={post?._id}
                    post={post}
                    onUpdate={() => {
                        setSelectedPost(post);
                        setUpdateDialogOpen(true);
                    }}
                    onDelete={() => {
                        setSelectedPostId(post?._id);
                        setDeleteDialogOpen(true);
                    }}
                    accessToken={accessToken}
                />
            ))}

            <DeletePostDialog
                open={deleteDialogOpen}
                onOpenChange={setDeleteDialogOpen}
                postId={selectedPostId}
                onDeleteUserPost={onDeleteUserPost}
            />

            <UpdatePostDialog
                open={updateDialogOpen}
                onOpenChange={setUpdateDialogOpen}
                post={selectedPost}
                onUpdateUserPost={onUpdateUserPost}
            />
        </div>
    );
};

export default FeedList;
