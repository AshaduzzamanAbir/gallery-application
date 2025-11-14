import axios from "axios";
import React, { useState, useEffect } from "react";

const Gallery = () => {
  const [userdata, setUserData] = useState([]);
  const [index, setIndex] = useState(1);

  // Fetch Data
  const fetchData = async () => {
    try {
      const response = await axios.get(
        `https://picsum.photos/v2/list?page=${index}&limit=30`
      );
      setUserData(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, [index]);

  let printUserData = (
    <div className="bg-gray-800 w-full flex text-center justify-center">
      <h3 className="w-full m-auto text-white text-2xl font-bold text-center mb-4">
        Loading Images...
      </h3>
    </div>
  );

  if (userdata.length > 0) {
    printUserData = userdata.map(function (item, index) {
      return (
        <a href={item.url} target="_blank" key={index}>
          <div className="overflow-hidden rounded-lg shadow-md hover:scale-105 transition-transform duration-300 cursor-pointer text-white bg-gray-900">
            <img
              src={item.download_url}
              alt={item.author}
              className="object-cover w-full h-48"
              loading="lazy"
            />
            <p className="text-gray-200 text-center py-1 text-sm">
              {item.author}
            </p>
          </div>
        </a>
      );
    });
  }

  return (
    <div className="max-w-screen-2xl mx-auto bg-gray-800 py-4">
      {/* Heading */}

      {/* Responsive Gallery Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 p-2">
        {printUserData}
      </div>
      <div className=" fixed gap-6 items-center flex left-1/2 bottom-5 -translate-x-1/2 bg-[#2D3142]  px-12 py-6 rounded  text-white   bg-opacity-60 backdrop-filter backdrop-blur-lg">
        <button
          onClick={() => {
            if (index > 0) {
              setIndex(index - 1);
            }
          }}
          className="bg-gray-600 text-white px-6 py-2 cursor-pointer hover:bg-gray-950 duration-300 rounded active:scale-90"
        >
          Prev
        </button>
        <h4 className="text-white text-lg">Page- {index}</h4>
        <button
          onClick={() => setIndex(index + 1)}
          className="bg-gray-600 text-white px-6 py-2 cursor-pointer hover:bg-gray-950 duration-300 rounded active:scale-90"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Gallery;
