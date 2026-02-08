import { createSlice } from '@reduxjs/toolkit'
import { ToastContainer, toast } from 'react-toastify';

const initialState = {
  pastes: localStorage.getItem('pastes') ? JSON.parse(localStorage.getItem('pastes')) : [],
}

export const pasteSlice = createSlice({
  name: 'paste',
  initialState,
  reducers: {
    addToPaste: (state, action) => {
      const paste = action.payload
      state.pastes.push(paste)
      localStorage.setItem('pastes', JSON.stringify(state.pastes))
      toast.success('Paste created successfully!')
    },

    updateToPastes: (state, action) => {
      const paste = action.payload
      const index = state.pastes.findIndex((item) => item._id === paste._id)
      if (index !== -1) {
        state.pastes[index] = paste
        localStorage.setItem('pastes', JSON.stringify(state.pastes))
        toast.success('Paste updated successfully!')

      }
    },

    resetAllPastes: (state) => {
      state.pastes = []
      localStorage.removeItem('pastes')
    },

    removeFromPastes: (state, action) => {
      const pasteId = action.payload

      console.log('Removing paste with ID:', pasteId) // Debugging log

      const index = state.pastes.findIndex((item) => item._id === pasteId)
      if (index !== -1) {
        state.pastes.splice(index, 1)
        localStorage.setItem('pastes', JSON.stringify(state.pastes))
        toast.success('Paste removed successfully!')
    }
    },
  },
})


// Action creators are generated for each case reducer function
export const { addToPaste, updateToPastes, removeFromPastes, resetAllPastes } = pasteSlice.actions
export default pasteSlice.reducer