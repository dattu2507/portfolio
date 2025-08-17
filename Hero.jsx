import React from "react";

import styles from "./Hero.module.css";
import { getImageUrl } from "../../utils";

export const Hero = () => {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Hi, I'm Chamarthi Datta Raghuram</h1>
        <p className={styles.description}>
          I'm a full-stack developer with a passion for building web applications that are not only functional but also visually appealing. I love to create seamless user experiences and write clean, efficient code.
        </p>
        <a href="mailto:dattuchamarthi@gmail.com" className={styles.contactBtn}>
          Contact Me
        </a>
      </div>
      <img
        src={getImageUrl("hero/heroImage.png")}
        alt="Hero image of me"
        className={styles.heroImg}
      />
      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />
    </section>
  );
};