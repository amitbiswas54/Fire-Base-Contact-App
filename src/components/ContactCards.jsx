import { deleteDoc } from 'firebase/firestore'
import React from 'react'
import { FaEdit, FaRegUserCircle } from 'react-icons/fa'
import { MdDelete } from 'react-icons/md'
import { db } from '../config/firebase'
import { doc,serverTimestamp } from 'firebase/firestore'
import AddAndUpdateContact from './AddAndUpdateContact'
import useDisClose from '../hooks/useDisClose'
import { toast } from 'react-toastify'

function ContactCards({contact}) {

  const { modalOpen, handleModal, handleModalClose}= useDisClose()

const deteleContact = async (id)=>{ 
  try {
    await deleteDoc(doc(db,'contacts',id))
    updateDoc(doc(db,"contacts", id),{
      timestamp: serverTimestamp()
    })
    toast.error("Contact Deleted Successfully")
    // await deleteDoc(doc(db,"contacts",id))   
  }
  catch (error) {
    console.log("Error deleting contact:", error)
  }
}



  return (
   <>
            <li key={contact.id} className="border bg-amber-200 items-center text-amber-900 flex gap-3 rounded-md p-2 my-2">
                      <FaRegUserCircle className="text-5xl"/>
                      <div className="">
                      <h2 className="text-xl font-semibold">{contact.name}</h2>
                      <p className="text-sm">{contact.email}</p>
                      </div>
                      <div className="flex gap-2 ms-auto">
                      <FaEdit onClick={handleModal} className="text-2xl text-amber-900 hover:text-blue-800 cursor-pointer"/>
                      <MdDelete onClick={()=>deteleContact(contact.id)} className="text-2xl text-amber-900 hover:text-red-800 cursor-pointer"/>
                      </div>

                    </li>
             <AddAndUpdateContact isUpdate contact={contact} modalOpen={modalOpen} handleModalClose={handleModalClose}/>


   </>
  )
}

export default ContactCards