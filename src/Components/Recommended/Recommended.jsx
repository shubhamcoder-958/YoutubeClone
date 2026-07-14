import React from "react";
import "./Recommended.css";
import thumbnail1 from "../../assets/assets/thumbnail1.png";
import thumbnail2 from "../../assets/assets/thumbnail2.png";
import thumbnail3 from "../../assets/assets/thumbnail3.png";
import thumbnail4 from "../../assets/assets/thumbnail4.png";
import thumbnail5 from "../../assets/assets/thumbnail5.png";
import thumbnail6 from "../../assets/assets/thumbnail6.png";
import thumbnail7 from "../../assets/assets/thumbnail7.png";
import thumbnail8 from "../../assets/assets/thumbnail8.png";
import { useState } from "react";
import { API_KEY, value_converter } from "../../data";
import { Link, data } from "react-router-dom";
import { useEffect } from "react";

const Recommended = ({ categoryId }) => {
  const [apiData, setApiData] = useState([]);
  const fetchData = async () => {
    const relatedVideo_url = `https://www.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&chart=mostPopular&regionCode=IN&maxResults=50&videoCategoryId=${categoryId}&key=${API_KEY}`;
    await fetch(relatedVideo_url)
      .then((res) => res.json())
      .then((data) => setApiData(data.items));
  };
  useEffect(() => {
    fetchData();
  }, []);
  return (
    <div className="recommended">
      {apiData.map((item, index) => {
        return (
          <Link
            to={`/video/${item.snippet.categoryId}/${item.id}`}
            key={index}
            className="side-video-list"
          >
            <img src={item.snippet.thumbnails.medium.url} alt="" />
            <div className="vid-info">
              <h4>{item.snippet.title}</h4>
              <p>{item.snippet.channelTitle}</p>
              <p>{value_converter(item.statistics.viewCount)} Views</p>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default Recommended;
