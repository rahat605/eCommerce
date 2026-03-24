import React from 'react';
import styles from "./Popular.module.css";
import items from "../../Data/Item.json";
import Item from "./Item";

const Popular = () => {
  return (
    <div className={styles.popular}>
      <h2 className={styles.popularItem}>Popular Items</h2>
      <div className={styles.items}>
        {items.map((item, id) => (
          <Item key={id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default Popular;