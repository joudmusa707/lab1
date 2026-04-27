import { use, useState } from "react";
import Form from "./components/Form";
import List from "./components/List";

function App() {
  const [contacts, setContacts] = useState([]);
  let addContact = (newContact) => {
    setContacts([...contacts, newContact]);
    console.log(contacts);
  };
  function deleteContact({ name }) {}
  return (
    <>
      <Form addContact={addContact} />
      <List contacts={contacts} />
    </>
  );
}

export default App;
