import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import "./index.css"

const UserDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [user, setUser] = useState(null)

  useEffect(() => {
    const fetchUser = async () => {
      const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      const data = await res.json()

      const formattedUser = {
        id: data.id,
        name: data.name,
        email: data.email,
        phone: data.phone,
        website: data.website,
        company: { name: data.company.name },
        address: {
          street: data.address.street,
          city: data.address.city,
        },
      }

      setUser(formattedUser)
    }

    fetchUser()
  }, [id])

  if (!user) return <p className="loading-text">Loading user details...</p>

  return (
    <div className="detail-container">
      <div className="user-card">
        <button className="back-btn" onClick={() => navigate(-1)}>
          &larr; Back to Dashboard
        </button>
        
        <h2>{user.name}</h2>
        
        <div className="detail-row">
          <span className="detail-label">Email:</span> {user.email}
        </div>
        <div className="detail-row">
          <span className="detail-label">Phone:</span> {user.phone}
        </div>
        <div className="detail-row">
          <span className="detail-label">Website:</span> {user.website}
        </div>
        <div className="detail-row">
          <span className="detail-label">Company:</span> {user.company.name}
        </div>
        <div className="detail-row">
          <span className="detail-label">Address:</span> {user.address.street}, {user.address.city}
        </div>
      </div>
    </div>
  )
}

export default UserDetails