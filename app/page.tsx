"use client";

import { useState, useEffect } from "react";
import Counter from "./components/Counter";
import NameInput from "./components/NameInput";
import Link from "next/link";

export default function Home() {
  const [count, setCount] = useState(5);
  const [name, setName] = useState("");

  useEffect(() => {
    console.log("Count berubah:", count);
  }, [count]); //Use effect = Kalo variabel count berubah

  return (
    <main>
      <h1>Belajar Next.js</h1>

      <NameInput
        name={name}
        onChange={setName}
      />

      <Counter
        count={count}
        onIncrement={() => setCount(count + 1)}
        onReset={() => setCount(0)}
      />

      <Link href="/about">
        Ke halaman About
      </Link>
    </main>
  );
}
