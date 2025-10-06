import React from 'react'
import { deletePost, fetchPosts, updatePost } from "../api/api"
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
const FetchRQ = () => {
  const [pageNumber, setPageNumber] = useState(0)
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["posts", pageNumber],
    queryFn: () => fetchPosts(pageNumber),
    placeholderData: keepPreviousData
  })


  //! mutation function to delete the post
  const deleteMutation = useMutation({
    mutationFn: (id) => deletePost(id),
    onSuccess: (data, id) => {
      queryClient.setQueryData(["posts", pageNumber], (curElem) => {
        return curElem?.filter((post) => post.id !== id);
      })
    }
  })
  const updateMutation = useMutation({
    mutationFn: (id) => updatePost(id),
    onSuccess: (data, id) => {
      queryClient.setQueryData(["posts", pageNumber], (curElem) => {
        return curElem?.map((post) => post.id === id ? { ...post, title: "I am updated" } : post);
      })
    }
  })

  if (isPending) return <div>loading...</div>
  if (isError) return <div>error...</div>
  return (
    <div>
      <ul className="section-accordion">
        {data?.map((curElem) => {
          const { id, title, body } = curElem
          return (
            <li key={id} onClick={() => navigate(`/rq/${id}`)}>
              <p>{id}</p>
              <p>{title}</p>
              <p>{body}</p>
              <button onClick={(e) => { e.stopPropagation(); deleteMutation.mutate(id) }}>Delete</button>
              <button onClick={(e) => { e.stopPropagation(); updateMutation.mutate(id) }}>Update</button>
            </li>
          )
        })}
      </ul>


      <div className='pagination-section container'>
        <button disabled={pageNumber === 0} onClick={() => setPageNumber((prev) => prev - 1)}>Prev</button>
        <h2>{pageNumber}</h2>
        <button onClick={() => setPageNumber((prev) => prev + 1)}>Next</button>
      </div>
    </div>
  )
}

export default FetchRQ