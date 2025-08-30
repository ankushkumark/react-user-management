import React, { useState, useEffect } from "react";
import axios from "axios";
import { User } from "../types";

interface Props {
  existingUser?: User; // edit mode
  onSuccess: (user?: User, isEdit?: boolean) => void; // callback for parent
}

function UserForm({ existingUser, onSuccess }: Props) {
  const [formData, setFormData] = useState<User>({
    name: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    if (existingUser) {
      setFormData(existingUser);
    }
  }, [existingUser]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (existingUser) {
        const res = await axios.put(
          `https://jsonplaceholder.typicode.com/users/${existingUser.id}`,
          formData
        );
        alert("User updated successfully!");
        onSuccess(res.data, true); // pass updated user
      } else {
        const res = await axios.post(
          "https://jsonplaceholder.typicode.com/users",
          formData
        );
        alert("User created successfully!");
        onSuccess(res.data, false); // pass new user
      }
      setFormData({ name: "", email: "", phone: "" }); // reset
    } catch (err) {
      alert("Something went wrong!");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
      <h3>{existingUser ? "Edit User" : "Create User"}</h3>
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
        required
      />
      <br />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
      />
      <br />
      <input
        type="text"
        name="phone"
        placeholder="Phone"
        value={formData.phone}
        onChange={handleChange}
        required
      />
      <br />
      <button type="submit">
        {existingUser ? "Update User" : "Add User"}
      </button>
    </form>
  );
}

export default UserForm;
