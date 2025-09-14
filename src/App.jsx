import { Children, useEffect, useState } from "react";
import Navbar from "./components/Navbar"
import { FaSearch  } from 'react-icons/fa';
import { FiPlusCircle } from "react-icons/fi";
import { db } from "./config/firebase";
import { getDocs } from "firebase/firestore";
import { FaRegUserCircle } from "react-icons/fa";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import ContactCards from "./components/ContactCards";
import Modal from "./components/Modal";
import AddAndUpdateContact from "./components/AddAndUpdateContact";
import useDisClose from "./hooks/useDisClose";
  import { ToastContainer, toast } from 'react-toastify';
import NotFound from "./components/NotFound";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";


function App() {

  const [contacts,setContacts] = useState([])


  

  const { modalOpen, handleModal, handleModalClose}= useDisClose()



  useEffect(()=>{

    const getContacts = async ()=>{

      try {
        const contactRef = collection(db,"contacts");
        const q = query(contactRef, orderBy("createdAt", "desc")); // newest first

  onSnapshot(q, (snapshot) => {
      const contactlist = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setContacts(contactlist);
    });

      //   onSnapshot(contactRef, (snapshot)=>{
      //   const contactlist = snapshot.docs.map((doc)=>({id:doc.id,...doc.data()}))
      //   setContacts(contactlist)
      //  return contactlist
      
      // })
        } catch (error) {
        console.log("Error fetching contacts:", error)
      }

    }
    getContacts()
  },[])


  const filterContacts = (e)=>{

    const value = e.target.value;
    
    const contactRef = collection(db,"contacts");

        onSnapshot(contactRef, (snapshot)=>{
        const contactlists = snapshot.docs.map((doc)=>({id:doc.id,...doc.data()}));

        const filteredContacts = contactlists.filter((contact)=>
          contact.name.toLowerCase().includes(value.toLowerCase()) ||
          contact.email.toLowerCase().includes(value.toLowerCase())
        )
        
        setContacts(filteredContacts)
       return filteredContacts
      
      })

  }

  return (
    <>
    <div className='mx-auto max-w-[370px] m-4'>
    <Navbar/>
            <div className="flex gap-2">
              <div className='pt-4 relative flex flex-grow items-center gap-2'>
                      <FaSearch className="text-white absolute text-3xl ps-3" />
                  <input type="text" onChange={filterContacts} placeholder="Search Contacts" 
                  className='border border-white h-10 rounded-md w-full text-white pl-9' />

                
                  <FiPlusCircle className="text-amber-300 hover:text-amber-500 cursor-pointer text-5xl"
                  onClick={handleModal}/>
                </div>


            </div>
            
              <div>
                <ul>
                  {contacts.length <= 0 ? <NotFound/> : contacts.map((contact)=>(
                    <ContactCards key={contact.id} contact={contact} />
                  ))}
                </ul>
              </div>

                  
          
             <AddAndUpdateContact modalOpen={modalOpen} handleModalClose={handleModalClose}/>
                 
      <ToastContainer position="bottom-center"/>
           
    </div>
    </>
  )
}
 
export default App
