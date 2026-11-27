import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  let navigate = useNavigate();

  return (
    <section className="hero">
      <div className="heroText">
        <h1>Walk on fresh snow.</h1>
        <p>
          Hand-picked running, trail and street shoes from the brands you trust.
          Pale, clean and built to last.
        </p>
        <button
          className="btnPrimary"
          onClick={() => {
            navigate("/shoe");
          }}
        >
          Shop all shoes
        </button>
      </div>

      <div className="heroImage">
        <img
          src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1100&q=80"
          alt="Premium running shoe"
        />
      </div>
    </section>
  );
};

export default Home;
