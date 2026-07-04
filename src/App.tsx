import { useEffect } from 'react'

function App() {
  useEffect(() => {
    fetch('http://127.0.0.1:8000/admin/')
      .then(res => console.log('Status:', res.status))
      .catch(err => console.error('Connection Error:', err))
  }, [])

  return <div>Testing Django connection...</div>
}

export default App