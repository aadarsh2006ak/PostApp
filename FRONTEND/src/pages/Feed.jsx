import React, { useEffect, useState } from "react";
import CreatePost from "./CreatePost";
import axios from "axios";

const Feed = () => {
  const [post, setPost] = useState([]);
  const [loading, setLoading] = useState(true);

  const getData = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/posts`);

      console.log(res.data);

      // sirf array save karo
      setPost(res.data.post);

    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 p-10">

      <h1 className="text-white text-4xl text-center mb-10">
        Feed
      </h1>

      {loading ? (
        <h2 className="text-white text-center">
          Loading...
        </h2>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {post.map((item) => (
            <div
              key={item._id}
              className="bg-gray-800 rounded-xl overflow-hidden"
            >
              <img
                src={item.image}
                alt=""
                className="w-full h-72 object-cover"
              />

              <div className="p-4">
                <p className="text-white">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}

        </div>
      )}
    </div>
  );
};

export default Feed;