import styles from "../styles/Home.module.css";
import Navbar from "../components/Navbar";
import Image from "next/image";
import profilePic from "../public/profile.jpg";

export default function Home() {
  return (
    <>
      <Navbar />
      <div className={styles.hero}>
        <Image
          src={profilePic}
          alt="Profile picture"
          width={200}
          height={200}
        />
        <h1>Hi, I am Brian Achira</h1>
        <p>Frontend Developer | Designer | Problem Solver</p>
      </div>
    </>
  );
}
