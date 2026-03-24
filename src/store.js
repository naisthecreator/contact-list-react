const API_URL = "https://playground.4geeks.com/contact";
const AGENDA_SLUG = "my_agenda";

export const initialStore = () => {
  return {
    contacts: [],
    editContact: null,
  };
};

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case "set_contacts":
      return { ...store, contacts: action.payload };
    case "add_contact":
      return { ...store, contacts: [...store.contacts, action.payload] };
    case "update_contact":
      return {
        ...store,
        contacts: store.contacts.map((c) =>
          c.id === action.payload.id ? action.payload : c
        ),
      };
    case "delete_contact":
      return {
        ...store,
        contacts: store.contacts.filter((c) => c.id !== action.payload),
      };
    case "set_edit_contact":
      return { ...store, editContact: action.payload };
    default:
      throw Error("Unknown action: " + action.type);
  }
}

export async function fetchContacts(dispatch) {
  try {
    const res = await fetch(`${API_URL}/agendas/${AGENDA_SLUG}`);
    if (res.status === 404) {
      await fetch(`${API_URL}/agendas/${AGENDA_SLUG}`, { method: "POST" });
      dispatch({ type: "set_contacts", payload: [] });
      return;
    }
    const data = await res.json();
    dispatch({ type: "set_contacts", payload: data.contacts || [] });
  } catch (err) {
    console.error("Error fetching contacts:", err);
  }
}

export async function createContact(dispatch, contact) {
  try {
    const res = await fetch(`${API_URL}/agendas/${AGENDA_SLUG}/contacts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(contact),
    });
    if (!res.ok) throw new Error("Failed to create contact");
    const data = await res.json();
    dispatch({ type: "add_contact", payload: data });
    return true;
  } catch (err) {
    console.error("Error creating contact:", err);
    return false;
  }
}

export async function updateContact(dispatch, id, contact) {
  try {
    const res = await fetch(`${API_URL}/agendas/${AGENDA_SLUG}/contacts/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(contact),
    });
    if (!res.ok) throw new Error("Failed to update contact");
    const data = await res.json();
    dispatch({ type: "update_contact", payload: data });
    return true;
  } catch (err) {
    console.error("Error updating contact:", err);
    return false;
  }
}

export async function deleteContact(dispatch, id) {
  try {
    const res = await fetch(`${API_URL}/agendas/${AGENDA_SLUG}/contacts/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Failed to delete contact");
    dispatch({ type: "delete_contact", payload: id });
    return true;
  } catch (err) {
    console.error("Error deleting contact:", err);
    return false;
  }
}
