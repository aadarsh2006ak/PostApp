import axios from 'axios';
import React from 'react'
import { useNavigate } from 'react-router-dom';

const CreatePost = () => {

  const navigate = useNavigate()

  const handleSubmit=(e)=>{
    e.preventDefault()

    const formData = new FormData(e.target)

    axios.post(`${import.meta.env.VITE_API_BASE_URL}/create-post`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
    .then((res)=>{
      navigate("/feed")
      console.log(res);
    })
    .catch((err)=>{
      console.log(err);
      alert("error creating post")
    })
  }

  return (
   <div className="min-h-screen w-full bg-gray-900 flex items-center justify-center px-4">
  <div className="w-full max-w-lg bg-gray-800 rounded-2xl shadow-lg p-8">
    <h1 className="text-3xl font-bold text-white text-center mb-8">
      Create your post
    </h1>

    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      
      <div>
        <label className="block text-gray-300 mb-2">
          Upload Image
        </label>
        <input
          className="w-full rounded-lg border border-gray-600 bg-gray-700 text-white p-3 file:mr-4 file:rounded-md file:border-0 file:bg-green-600 file:px-4 file:py-2 file:text-white hover:file:bg-green-700"
          type="file"
          name="image"
          accept="image/*"
        />
      </div>

      <input
        type="text"
        name="caption"
        placeholder="Enter caption"
        required
        className="w-full rounded-lg border border-gray-600 bg-gray-700 p-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
      />

      <button
        type="submit"
        className="w-full rounded-lg bg-green-600 py-3 text-white font-semibold hover:bg-green-700 transition"
      >
        Submit
      </button>

    </form>
  </div>
</div>
  )
}

export default CreatePost
