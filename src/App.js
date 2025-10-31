import React from "react";
import Header from "./components/Header";
import CardStack from "./components/CardStack";

export default function App() {
  return (
    <div className="min-h-screen">
      <div className="max-w-[1200px] mx-auto px-8">
        <Header />
        <CardStack />
      </div>
    </div>
  );
}
