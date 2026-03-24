import { useEffect } from "react";
import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { fetchContacts } from "../store";
import { ContactCard } from "../components/ContactCard";

export const Contacts = () => {
  const { store, dispatch } = useGlobalReducer();

  useEffect(() => {
    fetchContacts(dispatch);
  }, []);

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-end mb-3">
        <Link to="/add-contact">
          <button className="btn btn-success">Add new contact</button>
        </Link>
      </div>
      {store.contacts.length === 0 ? (
        <p className="text-center text-muted mt-5">No contacts yet. Add your first contact!</p>
      ) : (
        store.contacts.map((contact) => (
          <ContactCard key={contact.id} contact={contact} />
        ))
      )}
    </div>
  );
};
