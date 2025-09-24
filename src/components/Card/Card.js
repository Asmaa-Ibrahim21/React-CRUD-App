import React from "react";
import styles from "./Card.module.css";

const Card = ({ id, name, age, phone, type, deleteFunc, editCard }) => {
  return (
    <div className={`${styles.card} ${type === "boy" ? styles.boy : styles.girl}`}>
      <div className={styles.styleForDiv}>Name : {name}</div>
      <div className={styles.styleForDiv}>Age : {age}</div>
      <div className={styles.styleForDiv}>Phone : {phone}</div>
      {/* <div>Type : {type}</div> */}

      <div className={styles.btns}>
        <div
          className={styles.deleteBtn}
          onClick={(e) => deleteFunc(e, id)}
        >
          Delete
        </div>

        <div
          className={styles.editBtn}
          onClick={() => editCard(id)}
        >
          Edit
        </div>
      </div>
    </div>
  );
};

export default Card;
