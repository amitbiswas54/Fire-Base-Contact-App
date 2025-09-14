import React from "react";
import { createPortal } from "react-dom";
import { IoIosCloseCircleOutline } from "react-icons/io";

function Modal({ openModal, closeModal, children }) {
  return createPortal (
    <>
      {openModal && (
        <div className="gird place-items-center place-content-center w-full h-full fixed start-0 top-0 bottom-0 z-50  ">
        <div
          className="bg-amber-100 rounded-md p-4  relative z-50 max-w-[370px] mx-auto
         "
        >
          <div>
            <div className="relative flex">
            
              <span
                onClick={closeModal}
                className="cursor-pointer absolute text-amber-950 right-2 text-2xl font-bold"
              >
                <IoIosCloseCircleOutline />
              </span>
            </div>

            <div>
                {children}
            </div>
          </div>
        </div>

        <div className="backdrop-blur w-full h-full  start-0 top-0 absolute z-40 " onClick={closeModal}></div>
        </div>
      )}
    </>,
   document.getElementById("modal-root") )
}

export default Modal;
