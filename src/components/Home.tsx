import { useState } from "react"
import { useNavigate } from "react-router-dom";

const Home = () => {
    const [roomId, setRoomId] = useState('');
    const navigate = useNavigate();

  return (
    <div>
        <input type="text" placeholder="Enter Room Id" value={roomId} onChange={(e) => setRoomId(e.target.value)} style={{ width: '100%', height: '5vh' }} />
        <button type="submit" onClick={() => navigate('/room/${roomId}')} style={{ width: '100%', height: '40px', marginTop:'15px', backgroundColor:'lightblue' }}>Join</button>
    </div>
  )
}

export default Home