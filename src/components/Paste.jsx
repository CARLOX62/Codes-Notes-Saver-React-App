import React from 'react'
import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux'
import { useState } from 'react'
import { removeFromPastes } from '../redux/pasteSlice'
import { toast, ToastContainer } from 'react-toastify'
import { Link } from 'react-router-dom'


const Paste = () => {

  const pastes = useSelector(state => state.paste.pastes)

  const [searchTerm, setSearchTerm] = useState('')

  const dispatch = useDispatch()

  const filteredData = pastes.filter(paste => paste.title.toLowerCase().includes(searchTerm.toLowerCase()))

  function handleDelete(pasteId) {
    // Implement delete functionality here
    console.log('Deleting paste with ID:', pasteId)
    dispatch(removeFromPastes(pasteId))
  }

  function handleShare(pasteId) {
    const shareUrl = `${window.location.origin}/pastes/${pasteId}`
    navigator.clipboard.writeText(shareUrl)
    toast.success('Share link copied to clipboard!')
  }

  function formatDate(dateString) {
  const date = new Date(dateString)

  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })
}


  return (
    <div>
      <input className='p-2 rounded-2xl min-w-75 w-[50%] border border-gray-300 mt-4'
        type="text"
        placeholder="Search Here..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <div className='mt-8 flex flex-col gap-4'>
        {
          filteredData.length === 0 ? <p className='text-center text-gray-500'>No pastes found.</p> :
            filteredData.map(paste => (
              <div key={paste._id} className='p-4 border border-gray-300 rounded-lg shadow-md'>
                <h2 className='text-xl font-semibold mb-2'>{paste.title}</h2>
                <p className='text-gray-700'>{paste.content.substring(0, 100)}...</p>
                <div className='flex flex-row gap-4 place-content-evenly mt-4'>

                  <button className='bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition-colors duration-200'>
                    <Link to={`/?pasteId=${paste._id}`}>Edit</Link>
                  </button>

                  <button className='bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors duration-200'>
                    <Link to={`/pastes/${paste._id}`}>View</Link>
                  </button>

                  <button className='bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors duration-200' onClick={() => handleDelete(paste._id)}>
                    Delete
                  </button>

                  <button className='bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors duration-200'
                    onClick={() => {
                      navigator.clipboard.writeText(paste.content)
                      toast.success('Content copied to clipboard!')
                    }}>
                    Copy
                  </button>

                  <button className='bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition-colors duration-200'
                    onClick={() => handleShare(paste._id)}>
                    Share
                  </button>

                </div>
                <div className='text-sm text-gray-500 mt-2'>
                  {formatDate(paste.createdAt)}
                </div>
              </div>
            ))
        }
      </div>
    </div>
  )
}

export default Paste
