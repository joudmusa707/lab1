const List = ({ contacts, deleteContact }) => {
  return (
    <>
      <ul style={{ marginTop: "20px", listStyle: "none", padding: 0 }}>
        {contacts.map((contact, index) => {
          return (
            <>
              <li key={index}>
                {index + 1}. {contact.name} - {contact.email}{" "}
                <button onClick={() => deleteContact(contact)}>Delete</button>
              </li>
            </>
          );
        })}
      </ul>
    </>
  );
};
export default List;
