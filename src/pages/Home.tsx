import { useState } from "react";
import UserList from "../components/UserList";
import UserForm from "../components/UserForm";
import { User } from "../types";

function Home() {
  const [users, setUsers] = useState<User[]>([]);

  const handleSuccess = (user?: User, isEdit?: boolean) => {
    if (!user) return;
    if (isEdit) {
      setUsers((prev) =>
        prev.map((u) => (u.id === user.id ? user : u))
      );
    } else {
      setUsers((prev) => [...prev, { ...user, id: prev.length + 100 }]); 
      // id fake generate kar rahe hain
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Welcome to User Management</h1>

      {/* ✅ Create User Form */}
      <UserForm onSuccess={handleSuccess} />

      {/* ✅ User List */}
      <UserList users={users} setUsers={setUsers} />
    </div>
  );
}

export default Home;
