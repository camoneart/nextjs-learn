import React from 'react'

interface UserProfileContainerProps {
  id: string;
}

const UserProfileContainer = ({id}: UserProfileContainerProps) => {
  return (
    <div>
      <h1>UserProfileContainer</h1>
      <p>{id}</p>
    </div>
  )
}

export default UserProfileContainer;