import React from "react";

const UserRegisterModal = ({ onClose }) => {
  return (
    <div>
      <h5 className="mb-4">User Registration Form</h5>
      <form>
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label">User Code (USR_CD)</label>
            <input type="text" className="form-control" name="USR_CD" />
          </div>
          <div className="col-md-6">
            <label className="form-label">User Name (USR_NM)</label>
            <input type="text" className="form-control" name="USR_NM" />
          </div>
          <div className="col-md-6">
            <label className="form-label">User Status Code (USR_STATUS_CD)</label>
            <input type="text" className="form-control" name="USR_STATUS_CD" />
          </div>
          <div className="col-md-6">
            <label className="form-label">User Category Code (USR_CATG_CD)</label>
            <input type="text" className="form-control" name="USR_CATG_CD" />
          </div>
          <div className="col-md-6">
            <label className="form-label">Password (PASSWD)</label>
            <input type="password" className="form-control" name="PASSWD" />
          </div>
          <div className="col-md-6">
            <label className="form-label">Designation (DESIG)</label>
            <input type="text" className="form-control" name="DESIG" />
          </div>
          <div className="col-md-6">
            <label className="form-label">GPF Number (GPF_NO)</label>
            <input type="text" className="form-control" name="GPF_NO" />
          </div>
          <div className="col-md-6">
            <label className="form-label">Posting Code (POSTING_CD)</label>
            <input type="text" className="form-control" name="POSTING_CD" />
          </div>
          <div className="col-md-6">
            <label className="form-label">Circle Code (CIRCLE_CD)</label>
            <input type="text" className="form-control" name="CIRCLE_CD" />
          </div>
          <div className="col-md-6">
            <label className="form-label">Charge Code (CHARGE_CD)</label>
            <input type="text" className="form-control" name="CHARGE_CD" />
          </div>
          <div className="col-md-6">
            <label className="form-label">Group Code (GROUP_CD)</label>
            <input type="text" className="form-control" name="GROUP_CD" />
          </div>
          <div className="col-md-6">
            <label className="form-label">Checkpost Code (CHECKPOST_CD)</label>
            <input type="text" className="form-control" name="CHECKPOST_CD" />
          </div>
          <div className="col-md-6">
            <label className="form-label">Office Code (OFFICE_CD)</label>
            <input type="text" className="form-control" name="OFFICE_CD" />
          </div>
          <div className="col-md-6">
            <label className="form-label">Range Code (RANGE_CD)</label>
            <input type="text" className="form-control" name="RANGE_CD" />
          </div>
          <div className="col-md-6">
            <label className="form-label">Sub Office Code (SUB_OFFICE_CD)</label>
            <input type="text" className="form-control" name="SUB_OFFICE_CD" />
          </div>
          <div className="col-md-6">
            <label className="form-label">Password Creation Date (USR_PWD_CREATION_DT)</label>
            <input type="date" className="form-control" name="USR_PWD_CREATION_DT" />
          </div>
          <div className="col-md-6">
            <label className="form-label">Password Expire Date (PASSWORD_EXPIRE_DT)</label>
            <input type="date" className="form-control" name="PASSWORD_EXPIRE_DT" />
          </div>
          <div className="col-md-6">
            <label className="form-label">Policy Enforce (POLICY_ENFORCE)</label>
            <input type="text" className="form-control" name="POLICY_ENFORCE" />
          </div>
          <div className="col-md-6">
            <label className="form-label">Hint Question Code (HINT_QS_CD)</label>
            <input type="text" className="form-control" name="HINT_QS_CD" />
          </div>
          <div className="col-md-6">
            <label className="form-label">Hint Answer (HINT_ANS)</label>
            <input type="text" className="form-control" name="HINT_ANS" />
          </div>
          <div className="col-md-6">
            <label className="form-label">Controlling User Code (CONTROLLING_USR_CD)</label>
            <input type="text" className="form-control" name="CONTROLLING_USR_CD" />
          </div>
          <div className="col-md-6">
            <label className="form-label">Operations User Code (OPS_USR_CD)</label>
            <input type="text" className="form-control" name="OPS_USR_CD" />
          </div>
          <div className="col-md-6">
            <label className="form-label">Operations Date (OPS_DT)</label>
            <input type="date" className="form-control" name="OPS_DT" />
          </div>
          <div className="col-md-6">
            <label className="form-label">HRMS Code (HRMS_CODE)</label>
            <input type="text" className="form-control" name="HRMS_CODE" />
          </div>
          <div className="col-md-6">
            <label className="form-label">Main Post Tag (MAIN_PST_TG)</label>
            <input type="text" className="form-control" name="MAIN_PST_TG" />
          </div>
          <div className="col-md-6">
            <label className="form-label">Main Post Tag Date (MAIN_PST_TG_DT)</label>
            <input type="date" className="form-control" name="MAIN_PST_TG_DT" />
          </div>
          <div className="col-md-6">
            <label className="form-label">SPIO AA (SPIO_AA)</label>
            <input type="text" className="form-control" name="SPIO_AA" />
          </div>
          <div className="col-md-6">
            <label className="form-label">SPIO AA Tag Date (SPIO_AA_TG_DT)</label>
            <input type="date" className="form-control" name="SPIO_AA_TG_DT" />
          </div>
          <div className="col-md-6">
            <label className="form-label">SPIO AA Tag User Code (SPIO_AA_TG_USR_CD)</label>
            <input type="text" className="form-control" name="SPIO_AA_TG_USR_CD" />
          </div>
          <div className="col-md-6">
            <label className="form-label">Date Joined Current (DT_JOIN_CUR)</label>
            <input type="date" className="form-control" name="DT_JOIN_CUR" />
          </div>
          <div className="col-md-6">
            <label className="form-label">Bio Location Tag (BIO_LOCATION_TG)</label>
            <input type="text" className="form-control" name="BIO_LOCATION_TG" />
          </div>
          <div className="col-md-6">
            <label className="form-label">Bio Location Tag Date (BIO_LOCATION_TG_DT)</label>
            <input type="date" className="form-control" name="BIO_LOCATION_TG_DT" />
          </div>
        </div>

        {/* Actions */}
        <div className="d-flex justify-content-end mt-4">
          <button type="button" className="btn btn-secondary me-2" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            Register
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserRegisterModal;
