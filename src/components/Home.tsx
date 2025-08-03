import { useState } from "react"
import { useNavigate } from "react-router-dom";

const Home = () => {
    const [roomId, setRoomId] = useState('');
    const navigate = useNavigate();

  return (
    <div>
        <input type="text" placeholder="Enter Room Id" value={roomId} onChange={(e) => setRoomId(e.target.value)} />
        <button type="submit" onClick={() => navigate('/room/${roomId}')}>Join</button>
    </div>
  )
}

export default Home