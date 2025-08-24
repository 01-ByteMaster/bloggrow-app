import React from 'react';
import { useParams } from 'react-router-dom';


export const PostByTags = () => {
  const { tagName } = useParams();
  console.log("Tag from URL:", tagName);
  return (
    <>
    <div>PostByTags</div>
    <h1>Posts for {tagName}</h1>
    </>
  )
}
