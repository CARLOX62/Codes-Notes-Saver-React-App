import React, { useEffect } from 'react'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToPaste, updateToPastes } from '../redux/pasteSlice'

const Home = () => {
    const [title, setTitle] = useState('')
    const [content, setContent] = useState('')
    const [searchParams, setSearchParams] = useSearchParams()
    const pasteId = searchParams.get('pasteId')
    const dispatch = useDispatch()
    const allPastes = useSelector((state) => state.paste.pastes)

    useEffect(() => {
        if (pasteId) {
            const paste = allPastes.find((item) => item._id === pasteId)
            if (paste) {
                setTitle(paste.title)
                setContent(paste.content)
            }
        }
    }, [pasteId, allPastes])

    function createPaste() {
        const paste = {
            title: title,
            content: content,
            _id: pasteId ||
                Date.now().toString(36),
            createdAt: new Date().toISOString(),
        }
        if (pasteId) {
            // update paste
            dispatch(updateToPastes(paste))
        } else {
            // create paste
            dispatch(addToPaste(paste))
        }

        // after creating or updating the paste, reset the form and search params
        setTitle('')
        setContent('')
        setSearchParams({})

    }

    return (
        <div>
            <div className='flex flex-row gap-4 p-4 place-content-between'>
                <input className='w-full p-2 border border-gray-300 rounded-lg'
                    type="text"
                    placeholder='Enter Title Here'
                    value={title}
                    onChange={(e) => setTitle(e.target.value)} />

                <button onClick={createPaste} className='mt-2 w-[66%] px-6 py-3 rounded-xl font-semibold text-white
             bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500
             hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600
             shadow-lg hover:shadow-pink-500/40
             transition-all duration-300 ease-out
             active:scale-95 '>
                    {
                        pasteId ? 'Update Paste' : 'Create Paste'
                    }
                </button>
            </div>


            <div className='mt-8'>
                <textarea className='w-full h-96 p-2 border border-gray-300 rounded-lg'
                    placeholder='Enter Content Here'
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows={20}></textarea>
            </div>
        </div>
    )
}

export default Home
