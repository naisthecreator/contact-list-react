import { useState } from "react";
import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { deleteContact } from "../store";

export const ContactCard = ({ contact }) => {
  const { dispatch } = useGlobalReducer();
  const [showModal, setShowModal] = useState(false);

  const handleDelete = async () => {
    await deleteContact(dispatch, contact.id);
    setShowModal(false);
  };

  return (
    <>
      <div className="card mb-3 shadow-sm">
        <div className="card-body d-flex align-items-center">
          <img
            src={`https://i.pravatar.cc/100?u=${contact.id}`}
            alt={contact.full_name}
            className="rounded-circle me-3"
            style={{ width: "80px", height: "80px", objectFit: "cover" }}
          />
          <div className="flex-grow-1">
            <h5 className="mb-1">{contact.full_name}</h5>
            <p className="mb-0 text-muted">
              <i className="fas fa-map-marker-alt me-2"></i>
              {contact.address}
            </p>
            <p className="mb-0 text-muted">
              <i className="fas fa-phone me-2"></i>
              {contact.phone}
            </p>
            <p className="mb-0 text-muted">
              <i className="fas fa-envelope me-2"></i>
              {contact.email}
            </p>
          </div>
          <div className="d-flex flex-column gap-2">
            <Link to={`/edit-contact/${contact.id}`}>
              <i className="fas fa-pencil-alt text-dark fs-5"></i>
            </Link>
            <button
              className="btn btn-link p-0"
              onClick={() => setShowModal(true)}
            >
              <i className="fas fa-trash-alt text-dark fs-5"></i>
            </button>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirm Delete</h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <div className="modal-body">
                <p>Are you sure you want to delete <strong>{contact.full_name}</strong>?</p>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
