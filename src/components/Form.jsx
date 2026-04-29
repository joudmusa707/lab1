import { useState } from "react";
const Form = ({ addContact }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  let handleSubmit = (e) => {
    e.preventDefault();
    const NewContact = {
      name,
      email,
    };
    addContact(NewContact);
    // Clear the form fields after submission
    setName("");
    setEmail("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button type="submit">Add Contact</button>
    </form>
  );
};

export default Form;
