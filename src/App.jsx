import { use, useState } from "react";
import Form from "./components/Form";
import List from "./components/List";

function App() {
  const [contacts, setContacts] = useState([]);
  let addContact = (newContact) => {
    setContacts([...contacts, newContact]);
    console.log(contacts);
  };
  function deleteContact(oldContact) {
    setContacts(contacts.filter((newContacts) => newContacts !== oldContact));
  }
  return (
    <>
      <h1 style={{ textAlign: "center" }}>Contact Manager App</h1>
      <Form addContact={addContact} />
      <List contacts={contacts} deleteContact={deleteContact} />
    </>
  );
}

export default App;
