import { useState } from "react";

function SongCard({trackName, artistName,artworkUrl100,previewUrl}){
  const [likes, setLikes]= useState(0)

  return(
    
    <div className="bg-gray-800 rounded-xl overflow-hidden w-64 hover:scale-105 transition-transform">
      <img src={artworkUrl100.replace("100x100", "600x600")} alt={trackName} className="w-full h-56 object-cover"/>
      <h3 className="p-3 text-white">{trackName}</h3>
      <p  className="text-gray-400 text-xs">{artistName}</p>
      <audio className="w-full mt-2" controls src={previewUrl}/>
      <button className="mt-2 text-pink-500 text-sm" onClick={()=>setLikes(likes+1)}>❤️{likes}</button>
      
    </div>
  )
}

export default SongCard