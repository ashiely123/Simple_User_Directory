import { useEffect, useState } from 'react'
import './App.css'

function App() {

  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {

    const fetchUsers = async () => {

      try {

        const response = await fetch(
          'https://jsonplaceholder.typicode.com/users'
        )

        if (!response.ok) {
          throw new Error('Failed to fetch')
        }

        const data = await response.json()

        setUsers(data)

      } catch (err) {

        setError(true)

      } finally {

        setLoading(false)

      }
    }

    fetchUsers()

  }, [])

  if (loading) {
    return <h1>Loading users...</h1>
  }

  if (error) {
    return <h1>Failed to fetch users.</h1>
  }

  return (
    <div className="container">

      <h1>User List</h1>

      {users.map((user) => (
        <div className="user-card" key={user.id}>

          <h2>{user.name}</h2>

          <p>
            <strong>Email:</strong> {user.email}
          </p>

          <p>
            <strong>Company:</strong> {user.company.name}
          </p>

        </div>
      ))}

    </div>
  )
}

export default App