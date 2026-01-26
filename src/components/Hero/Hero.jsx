import React from "react";
import Styles from "./Hero.module.css";
import { getImageUrl } from "../../utils";

const Hero = () => {
  return (
    <div className={Styles.hero}>
      <div className={Styles.heroLeft}>
        <h2>Best deal!! Best price!!</h2>
        <p>Best collection for everyone.</p>
        <img
          src={getImageUrl("hero/bag.png")}
          alt="shopping bag"
          className={Styles.bag}
        />

        <div className={Styles.heroBtn}>
          <button className={Styles.btnItem}>
            Latest Collection{" "}
            <img
              src={getImageUrl("hero/arrow.png")}
              alt="arrowSign"
              className={Styles.arrow}
            />
          </button>
        </div>
      </div>
      <div className={Styles.heroRight}>
        <img
          src={getImageUrl("hero/model.png")}
          alt="heroModel"
          height="200px"
        />
      </div>
    </div>
  );
};

export default Hero;
