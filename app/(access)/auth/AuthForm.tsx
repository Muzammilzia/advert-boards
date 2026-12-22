"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { startSession } from "../accounts/demo";
import styles from "../access.module.css";

export default function AuthForm({ mode }: { mode: "register" | "login" }) {
  const router = useRouter();
  const register = mode === "register";
  const [visible, setVisible] = useState(false);

  return (
    <div className={styles.auth}>
      <div>
        <h1>{register ? "Create your account" : "Welcome back"}</h1>
        <p>{register ? "One login to list your spaces or plan your campaigns." : "Log in to your Advert Boards account."}</p>
        <form noValidate onSubmit={async event => {
          event.preventDefault();
          const email = event.currentTarget.querySelector("input")!.value;
          event.currentTarget.reset();
          router.push(register ? "/auth/login" : await startSession(email));
        }}>
          <label htmlFor="email">Email</label>
          <input id="email" type="email" autoComplete="email" placeholder="you@example.com" />
          <label htmlFor="password">Password</label>
          <div className={styles.password}>
            <input id="password" type={visible ? "text" : "password"}
              autoComplete={register ? "new-password" : "current-password"} placeholder="Enter your password" />
            <button type="button" aria-controls="password" onClick={() => setVisible(!visible)}>
              {visible ? "Hide" : "Show"}
            </button>
          </div>
          <button type="submit" className={styles.action}>{register ? "Create account" : "Log in"}</button>
        </form>
        <p className={styles.switch}>
          {register ? "Already have an account?" : "Don’t have an account?"}{" "}
          <Link href={register ? "/auth/login" : "/auth/register"}>{register ? "Log in" : "Sign up"}</Link>
        </p>
        <p className={styles.note}>Demo only. Use sample details. Credentials aren’t saved.
          {!register && <> Try <strong>demo@example.com</strong> to see existing accounts.</>}
        </p>
      </div>
      <figure>
        <img src={register ? "/poster-club-c.webp" : "/roam.webp"} alt="" />
        <figcaption>{register ? "Gulberg, Lahore" : "Shahrah-e-Faisal, Karachi"} <span aria-hidden="true">↗</span></figcaption>
      </figure>
    </div>
  );
}
