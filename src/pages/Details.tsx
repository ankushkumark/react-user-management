import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { User } from "../types";
import UserForm from "../components/UserForm";

function Details() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchUser = async () => {
    try {
      const res = await axios.get(
        `https://jsonplaceholder.typicode.com/users/${id}`
      );
      setUser(res.data);
    } catch (err) {
      setError("Failed to fetch user details");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, [id]);

  const handleDelete = async () => {
    try {
      await axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`);
      alert("User deleted successfully!");
      navigate("/");
    } catch (err) {
      alert("Failed to delete user!");
    }
  };

  if (loading) return <p>Loading user details...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!user) return <p>User not found!</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>User Details</h2>
      <p><b>ID:</b> {user.id}</p>
      <p><b>Name:</b> {user.name}</p>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Phone:</b> {user.phone}</p>

      <button onClick={handleDelete} style={{ color: "red", marginTop: "10px" }}>
        Delete User
      </button>

      {/* ✅ Edit Form */}
      <UserForm existingUser={user} onSuccess={fetchUser} />
    </div>
  );
}

export default Details;
