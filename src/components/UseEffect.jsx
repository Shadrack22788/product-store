import React, { useEffect, useState } from 'react'
import { PulseLoader } from "react-spinners";

const UseEffect = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);



  useEffect(() => {
    const fetchPost = async () => {
      setLoading(true);

      try {
        const response = await fetch("https://fakestoreapi.com/products");
        const data = await response.json();
        setPosts(data);
        console.log(data);
      } catch (error) {
        console.log("fetch error", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, []);


  return (
    <>
   
      {loading ? (
        <div className="flex justify-center py-10">
          <PulseLoader size={30} color="#d61676ff" />
        </div>
      ) : (

        <>
          <h1 className=' text-center text-5xl font-bold py-5'>Wellcome to my <br />special products!</h1>
          <div className='w-7/9 mx-auto grid grid-cols-2 bg-sky-300 gap-4 p-4'>

            {
              posts.map((post) => (
                <div key={post.id}>
                  <h3 className='capitalize bg-amber-500 text-white p-3 hover:bg-amber-200 hover:text-black'>title: {post.title}</h3>
                  <img className='' src={post.image} alt="" />
                  <button className='capitalize bg-green-500 text-white rounded p-2 hover:text-black ... hover:bg-white'>price: {post.price}</button>
                </div>
              ))}
          </div>
        </>
       
      )}
    </>
  );
};


export default UseEffect
