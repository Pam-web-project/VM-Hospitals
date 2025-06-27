import React, { forwardRef } from "react";
import { MODAL_TEXT } from "@src/features/HomePageFeatures/constants/constants";

const DoctorUnavailableModal = forwardRef(
  ({ id = "doctor_unavailable_modal" }, ref) => (
    <dialog id={id} ref={ref} className="modal">
      <div className="modal-box bg-white rounded-4xl">
        <h3 className="font-bold text-xl text-primary-purple">
          {MODAL_TEXT.TITLE}
        </h3>
        <p className="py-4">{MODAL_TEXT.MESSAGE}</p>
        <div className="modal-action">
          <form method="dialog">
            <button className="btn bg-primary-purple text-white">
              {MODAL_TEXT.CLOSE}
            </button>
          </form>
        </div>
      </div>
    </dialog>
  )
);

export default DoctorUnavailableModal;
