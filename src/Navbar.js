import {Link} from "react-router-dom"

function Navbar(){
  return(
    <nav className="bg-gray-900 px-8 py-4 flex items-center gap-8">
      <h2  className="text-pink-500 text-2xl font-bold">Music App</h2>
      <Link to="/" className="text-white hover:text-pink-500">Home</Link>
      <Link to="/about" className="text-white hover:text-pink-500">About</Link>
    </nav>
  )
}
export default Navbar