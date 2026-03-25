import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import "./index.css"

const Dashboard = () => {
  const [users, setUsers] = useState([])
  const [search, setSearch] = useState("")
  const [sortAsc, setSortAsc] = useState(true)

  const navigate = useNavigate()

  useEffect(() => {
    const fetchUsers = async () => {
      const res = await fetch("https://jsonplaceholder.typicode.com/users")
      const data = await res.json()

      const formattedData = data.map(user => ({
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        company: user.company.name
      }))

      setUsers(formattedData)
    }

    fetchUsers()
  }, [])

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  )

  const sorted = [...filtered].sort((a, b) =>
    sortAsc
      ? a.name.localeCompare(b.name)
      : b.name.localeCompare(a.name)
  )

  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">User Dashboard</h2>

      <div className="controls-wrapper">
        <input
          className="search-input"
          placeholder="Search by name or email..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <button className="sort-btn" onClick={() => setSortAsc(!sortAsc)}>
          Sort Name ({sortAsc ? "ASC" : "DESC"})
        </button>
      </div>

      <div className="table-wrapper">
        <table className="user-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Company</th>
            </tr>
          </thead>

          <tbody>
            {sorted.map(user => (
              <tr key={user.id} onClick={() => navigate(`/user/${user.id}`)}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td>{user.company}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Dashboard