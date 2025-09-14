import Modal from './Modal'
import { ErrorMessage, Field, Form, Formik } from 'formik';
import { db } from '../config/firebase';
import { addDoc, collection, doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { toast } from 'react-toastify';
import * as yap from 'yup';

const contatSechemaValidation = yap.object().shape(
  {
    name: yap.string().required("Name is required"),
    email: yap.string().email("Invalid email").required("Email is required")
  }
)


const AddAndUpdateContact = ({modalOpen,handleModalClose, isUpdate, contact}) => {


  const addContacts = async (contact)=>{
    try {
      const contactRef = collection(db,"contacts");
      await addDoc(contactRef, {
      ...contact,
      createdAt: serverTimestamp(),
    });
      toast.success("Contact Added Successfully")
      handleModalClose()
    }
    catch (error) {
      console.log("Error adding contact:", error)
    }
  }

  const updateContact = async (contact, id)=>{
    try {
      const contactRef = doc(db,"contacts" , id);
     await updateDoc(contactRef, {
      ...contact,
      updatedAt: serverTimestamp(),
    });
      toast.success("Contact Updated Successfully")
       handleModalClose()
    }
    catch (error) {
      console.log("Error adding contact:", error)
    }
  }


  return (
    <div> 
            <Modal openModal={modalOpen} closeModal={handleModalClose}>
            <h2 className='font-semibold text-2xl text-amber-800 pb-3'>Add Contactsa</h2>

            <Formik
            validationSchema={contatSechemaValidation}  
            initialValues={isUpdate ?
              {
                name:contact.name,
                email:contact.email
              }
              :
              {
                name:"",
                email:""
              }
            }
            onSubmit={(values)=>{
              console.log(values)
              isUpdate ? updateContact(values, contact.id) :  
              addContacts(values)
            }}
              >

                <Form className='flex flex-col gap-4'>
                      <div className='flex flex-col gap-1'>                    
                      <label htmlFor="name">Name</label>                       
                      <Field type="text"  name="name" 
                      className='border rounded-md h-10 ps-2'/> 
                      <p className='text-red-600  text-xs'><ErrorMessage name='name' /></p>                     
                      </div>
                      <div className='flex flex-col gap-1'>                   
                      <label htmlFor="email">Email</label>           
                      <Field type="email"  name="email" 
                      className='border rounded-md h-10 ps-2'/> 
                      <p className='text-red-500 text-xs'>
                        <ErrorMessage name='email'/></p>                    
                      </div>
            <button type="submit"
        className='bg-amber-800 hover:bg-amber-900 rounded-md h-10 text-white font-bold cursor-pointer'>
           {isUpdate ? 'Update': 'Add'} Contact</button>

                </Form>
            </Formik>

              </Modal>
    </div>
  )
} 

export default AddAndUpdateContact;