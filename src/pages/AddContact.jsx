import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { createContact, updateContact } from "../store";

export const AddContact = () => {
  const { store, dispatch } = useGlobalReducer();
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    address: "",
  });

  useEffect(() => {
    if (isEdit && store.contacts.length > 0) {
      const contact = store.contacts.find((c) => c.id === parseInt(id));
      if (contact) {
        setForm({
          full_name: contact.full_name || "",
          email: contact.email || "",
          phone: contact.phone || "",
          address: contact.address || "",
        });
      }
    }
  }, [id, store.contacts]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let success;
    if (isEdit) {
      success = await updateContact(dispatch, parseInt(id), form);
    } else {
      success = await createContact(dispatch, form);
    }
    if (success) navigate("/");
  };

  return (
    <div className="container mt-4">
      <h1 className="text-center">{isEdit ? "Edit contact" : "Add a new contact"}</h1>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label fw-bold">Full Name</label>
          <input
            type="text"
            className="form-control"
            name="full_name"
            placeholder="Full Name"
            value={form.full_name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label fw-bold">Email</label>
          <input
            type="email"
            className="form-control"
            name="email"
            placeholder="Enter email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label fw-bold">Phone</label>
          <input
            type="text"
            className="form-control"
            name="phone"
            placeholder="Enter phone"
            value={form.phone}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label fw-bold">Address</label>
          <input
            type="text"
            className="form-control"
            name="address"
            placeholder="Enter address"
            value={form.address}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary w-100">
          {isEdit ? "Update" : "save"}
        </button>
        <Link to="/" className="d-block text-center mt-2">
          or get back to contacts
        </Link>
      </form>
    </div>
  );
};
