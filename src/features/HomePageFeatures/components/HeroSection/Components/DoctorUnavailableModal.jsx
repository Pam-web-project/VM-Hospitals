import React, { forwardRef } from "react";
import { MODAL_TEXT } from "@src/features/HomePageFeatures/constants/constants";

const DoctorUnavailableModal = forwardRef(
  ({ id = "doctor_unavailable_modal" }, ref) => (
    <dialog id={id} ref={ref} className="modal">
      <div className="modal-box bg-white/50 backdrop-blur-xl rounded-4xl">
        <h3 className="font-bold text-lg">{MODAL_TEXT.TITLE}</h3>
        <p className="py-4">{MODAL_TEXT.MESSAGE}</p>
        <div className="modal-action">
          <form method="dialog">
            <button className="btn">{MODAL_TEXT.CLOSE}</button>
          </form>
        </div>
      </div>
    </dialog>
  )
);

export default DoctorUnavailableModal;
