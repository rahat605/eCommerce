import React from "react";
import { getImageUrl } from "../../utils";
import styles from "./Item.module.css";

const Item = ({ item: { imageSrc, title } }) => {
  return (
    <div className={styles.item}>
      <img
        src={getImageUrl(imageSrc)}
        alt={`Image of ${title}`}
        loading="lazy"
        className={styles.image}
      />
      <h3 className={styles.title}>{title}</h3>
    </div>
  );
};

export default Item;
