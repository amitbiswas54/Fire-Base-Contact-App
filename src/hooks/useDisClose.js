import React from 'react'
import { useState } from 'react'

function useDisClose() {

    const [modalOpen,setModalOpen] = useState(false)
    
      const handleModal = ()=>{
        setModalOpen(true)
      }
      const handleModalClose = ()=>{
        setModalOpen(false)
      }
      
    



  return {modalOpen,handleModal,handleModalClose} 
}

export default useDisClose