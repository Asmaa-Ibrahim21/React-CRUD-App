
import React, { useState, useEffect } from "react";
import Form from "../Layout/Form";
import Button from "../Layout/Button";

const AddUser = ({ AddNewUser, closeModal, editingUser, updateUser }) => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [phone, setPhone] = useState("");
  const [type, setType] = useState("");

  useEffect(() => {
    if (editingUser) {
      setName(editingUser.name || "");
      setAge(editingUser.age || "");
      setPhone(editingUser.phone || "");
      setType(editingUser.type || "");
    } else {
      setName("");
      setAge("");
      setPhone("");
      setType("");
    }
  }, [editingUser]);

  const onResetHandler = () => {
    setName("");
    setAge("");
    setPhone("");
    setType("");
  };

  const onSubmitHandler = (e) => {
    e.preventDefault();
    if (editingUser) {
      updateUser({ id: editingUser.id, name, age, phone, type });
    } else {
      AddNewUser({ id: Date.now(), name, age, phone, type });
    }
    onResetHandler();
    closeModal();
  };

  return (
    <Form onSubmit={onSubmitHandler}>
      <Form.Controller>
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </Form.Controller>

      <Form.Controller>
        <label htmlFor="age">Age</label>
        <input
          type="number"
          id="age"
          placeholder="Enter your age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
      </Form.Controller>

      <Form.Controller>
        <label htmlFor="phone">Phone</label>
        <input
          type="text"
          id="phone"
          placeholder="Enter your phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </Form.Controller>

      <Form.Controller>
        <label htmlFor="type">Gender</label>
        <input
          type="text"
          id="type"
          placeholder="Enter your Gender"
          value={type}
          onChange={(e) => setType(e.target.value)}
        />
      </Form.Controller>

      <div>
        <Button type="submit">{editingUser ? "Update" : "Save"}</Button>
        <Button type="button" onClick={onResetHandler}>
          Reset
        </Button>
      </div>
    </Form>
  );
};

export default AddUser;
