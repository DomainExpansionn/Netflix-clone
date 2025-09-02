import React, { useState } from 'react'
import cards_data from '../assets/cards/Cards_data'
import { useRef, useEffect } from 'react'

const TitleCards = ({title, category}) => {
    const [apiData, setApiData] = useState([]);
    const cardsRef = useRef();

    const options = {
    method: 'GET',
    headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI5OGRlOGI0MTliZmUwMjkxZTc3MzlhYzYxNjQyMjgwZiIsIm5iZiI6MTc1NTk4MjY0OC44MzUsInN1YiI6IjY4YWEyYjM4M2ZjZWE0NjEwZDlkYWJiMSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.0ooG3grncdrTV8uaOpfSdpvVQYP-RVQHH878vZTdy4s'
  }
};



    const handleWheel = (event)=>{
        event.preventDefault();
        cardsRef.current.scrollLeft += event.deltaY;
    }

    useEffect(() => {
      fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
      .then(res => res.json())
      .then(res => setApiData(res.results) )
      .catch(err => console.error(err));
        cardsRef.current.addEventListener('wheel', handleWheel);
    },[]);

  return (
    <div className=' mt-12 mb-8 '>
      <h2 className=' mb-2 font-bold text-lg '>{title?title:'Popular on Netflix'}</h2>
      <div className="card-list flex gap-3 overflow-x-scroll scrollbar-hide " ref={cardsRef}>
        {apiData.map((card, index) => {
            return (
            <div className="card relative flex-shrink-0 " key={index}>
                <img src={`https://image.tmdb.org/t/p/w500`+card.backdrop_path} alt="" className=' rounded-s cursor-pointer w-[240px] ' />
                <p className=' absolute bottom-[10px] right-[10px] ' >{card.original_title}</p>
            </div>
            )
        })}
      </div>
    </div>
  )
}

export default TitleCards
