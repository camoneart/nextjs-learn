import { Post } from "../_container/types";

const PostPresentation = ({children, post}: {children: React.ReactNode, post: Post}) => {
  return (
    <div>
      <h1>PostPresentation</h1>
      <p>{post.id}</p>
      {children}
    </div>
  );
};

export default PostPresentation;
