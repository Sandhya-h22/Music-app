import { useState } from "react";
import SongCard from "../components/SongCard";
function Home(){
  const [search, setSearch]=useState("")
  const [songs, setSongs]= useState([])
  const [loading, setLoading]=useState(false)
  const [error, seterror] = useState("")

  async function searchSong(){
    if(search==="") return
    setLoading(true)
    setSongs([])
    seterror("")

    try{
      let response=await fetch(`https://itunes.apple.com/search?term=${search}&media=music&limit=12`)
      let data= await response.json()

      if(data.resultCount>0 )
        {setSongs(data.results)}
      else{
        seterror("Not Found")
      }
      setLoading(false)
    }catch(error)
    {
      seterror("Something Wrong")
      setLoading(false)
    }
  }
  
  return(
    <div className="min-h-screen bg-gray-900 px-8 py-6 ">
      <h1 className="text-white text-4xl font-bold mb-6">Search</h1>
      <div>
        <input className="px-4 py-2 rounded-lg bg-gray-700 text-white w-80 outline-none"
        type="text"
        placeholder="Search Song"
        value={search} 
        onChange={(e)=>setSearch(e.target.value)}
        onKeyDown={(e)=>e.key==="Enter" && searchSong()  }
        className="px-4 py-2 rounded-lg bg-gray-700 text-white w-80 outline-none pr-8" />
        {search && (<button onClick={()=>{
        setSearch("")
        setSongs([])
        seterror("")
      }} className=" relative right-5  text-gray-400 hover:text-white">X</button>)}
        <button className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-2 rounded-lg font-bold" onClick={searchSong}>Search</button>
       
      </div>
      
       {loading && (
          <h2>processing</h2>
        )}
        {error && (
          <h2>{error}</h2>
        )}
        <div className="flex flex-wrap gap-5 mt-6">
          {songs.map((song)=>(
            <SongCard
            key={song.trackId}
            trackName={song.trackName}
            artistName={song.artistName}
            artworkUrl100={song.artworkUrl100}
            previewUrl={song.previewUrl}/>
          ))
          }
        </div>
    </div>
  )
}

export default Home