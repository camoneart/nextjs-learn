import React from "react";
import UserProfileContainer from "./UserProfileContainer";
import PostPresentation from "../_presentational/PostPresentation";
// import { getPost } from "../_services/postService";

async function PostContainer({ postId }: { postId: string }) {
  const post = await getPost(postId);

  return (
    <PostPresentation post={post}>
      <UserProfileContainer id={post.userId} />
    </PostPresentation>
  );
}

export default PostContainer;
