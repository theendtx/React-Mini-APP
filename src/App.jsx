import { useEffect, useState } from "react";

/* 🔵 3-БЛОК: Child component */
function UserItem({ name }) {
  return <li>{name}</li>;
}

function App() {
  /* 🔵 2-БЛОК: State */
  const [users, setUsers] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);

  /* 🔵 6-БЛОК: useEffect */
  useEffect(() => {
    setTimeout(() => {
      setUsers(["Ali", "Aruzhan", "Dias"]);
      setLoading(false);
    }, 1000);
  }, []);

  /* 🔵 5-БЛОК: Form logic */
  function addUser(e) {
    e.preventDefault();
    if (text === "") return;

    setUsers([...users, text]);
    setText("");
  }

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      {/* 🔵 1-БЛОК */}
      <h2>👥 User List</h2>

      {/* 🔵 6-БЛОК: Loading */}
      {loading && <p>Жүктелуде...</p>}

      {/* 🔵 4-БЛОК: Conditional + List */}
      {!loading && users.length === 0 && <p>User жоқ</p>}

      {!loading && (
        <ul>
          {users.map((user, index) => (
            <UserItem key={index} name={user} />
          ))}
        </ul>
      )}

      {/* 🔵 5-БЛОК: Controlled input */}
      <form onSubmit={addUser}>
        <input
          placeholder="Жаңа user"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">Қосу</button>
      </form>
    </div>
  );
}

export default App;
