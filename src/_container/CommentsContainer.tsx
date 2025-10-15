import React from 'react'

export interface CommentsContainerProps {
  postId: string;
}

const CommentsContainer = ({postId}: CommentsContainerProps) => {
  return (
    <div>
      <h1>CommentsContainer</h1>
      <p>{postId}</p>
    </div>
  )
}

export default CommentsContainer;