import React from 'react'
import { useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'


const ViewPaste = () => {

  const { id } = useParams()

  const allPastes = useSelector((state) => state.paste.pastes)

  const paste = allPastes.find((p) => p._id === id)

  if (!paste) {
    return <div className="p-4 text-center">Paste not found</div>
  }


  return (
    <div>
      <div className='flex flex-row gap-4 p-4 place-content-between'>
        <input className='w-full p-2 border border-gray-300 rounded-lg'
          type="text"
          placeholder='Enter Title Here'
          disabled
          value={paste.title}
           />

        {/* <button onClick={createPaste} className='mt-2 w-[66%] px-6 py-3 rounded-xl font-semibold text-white
             bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500
             hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600
             shadow-lg hover:shadow-pink-500/40
             transition-all duration-300 ease-out
             active:scale-95 '>
          {
            pasteId ? 'Update Paste' : 'Create Paste'
          }
        </button> */}
      </div>


      <div className='mt-8'>
        <textarea className='w-full h-96 p-2 border border-gray-300 rounded-lg'
          placeholder='Enter Content Here'
          disabled
          value={paste.content}
          ></textarea>
      </div>
    </div>
  )
}

export default ViewPaste
