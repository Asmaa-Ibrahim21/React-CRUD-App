import React, { useState, useEffect } from "react";
import CardList from "../CardList/CardList";
import style from "./App.module.css";
import Filter from "../Filter/Filter";
import Modal from "../Modal/Modal";
import Button from "../Layout/Button";
import AddUser from "../AddUser/Adduser";

function App() {
  const [cardToggle, setcardToggle] = useState(true);
  const [filter, setfilter] = useState("");
  const [showModel, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const [state, setState] = useState(() => {
    const saved = localStorage.getItem("users");
    return saved
      ? JSON.parse(saved)
      : [
          { id: 1, name: "asmaa", age: 20, phone: "01012234567", type: "girl" },
          { id: 2, name: "ali", age: 21, phone: "01012234567", type: "boy" },
          { id: 6, name: "ahmed", age: 26, phone: "01012234567", type: "girl" },
          { id: 3, name: "salma", age: 32, phone: "01012234567", type: "boy" },
          { id: 4, name: "mohamed", age: 28, phone: "01012234567", type: "boy" },
        ];
  });

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(state));
  }, [state]);

  const deleteCard = (e, selectedId) => {
    setState((prevState) => prevState.filter((el) => el.id !== selectedId));
  };

  const filterNames = (name) => {
    setfilter(name);
  };

  const namesHandler = () => {
    if (filter.length !== 0) {
      return state.filter((el) =>
        el.name.toLowerCase().includes(filter.toLowerCase())
      );
    }
    return state;
  };

  const AddNewUser = (data) => {
    setState((prevState) => [...prevState, data]);
  };


  const editCard = (id) => {
    const userToEdit = state.find((el) => el.id === id);
    setEditingUser(userToEdit);
    setShowModal(true);
  };

  const updateUser = (updatedUser) => {
    setState((prevState) =>
      prevState.map((user) =>
        user.id === updatedUser.id ? updatedUser : user
      )
    );
    setEditingUser(null);
  };

  return (
    <div className={style.container}>
      <Modal show={showModel} closeModal={() => setShowModal(false)}>
        <AddUser
          AddNewUser={AddNewUser}
          updateUser={updateUser}
          closeModal={() => setShowModal(false)}
          editingUser={editingUser}
        />
      </Modal>
      <h1>Data Records</h1>
      <div className={style.btnContainer}>
        <Button onClick={() => setcardToggle(!cardToggle)}>
          {cardToggle ? "Hide Cards" : "Show Cards"}
        </Button>
        <Button
          onClick={() => {
            setEditingUser(null);
            setShowModal(true);
          }}
        >
          New Record
        </Button>
      </div>
      <div className={cardToggle ? style.show : style.hide}>
        <Filter filteration={filterNames} />
        <div>
          <CardList
            Namelist={namesHandler()}
            deleteFunc={deleteCard}
            editCard={editCard}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
