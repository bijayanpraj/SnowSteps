import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { fallbackImage } from "./fallback";

const ReadSingleShoe = () => {
  let params = useParams();
  let id = params.id;
  let navigate = useNavigate();

  let [shoe, setShoe] = useState(null);

  let getData = async () => {
    try {
      let result = await axios({
        url: `http://localhost:8000/shoe/${id}`,
        method: "get",
      });

      setShoe(result.data.result);
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    getData();
  }, [id]);

  if (!shoe) return <p className="empty">Loading...</p>;

  return (
    <div className="page single">
      <img
        src={shoe.image}
        alt={shoe.name}
        onError={(e) => {
          e.target.src = fallbackImage;
        }}
      />

      <div className="singleInfo">
        <p className="brand">{shoe.brand}</p>
        <h2>{shoe.name}</h2>
        <p className="price big">${shoe.price}</p>
        <p>{shoe.description}</p>
        <p className="meta">Category: {shoe.category}</p>
        <p className="meta">
          {shoe.quantity > 0 ? `${shoe.quantity} pairs in stock` : "Out of stock"}
        </p>

        <div className="btnRow">
          <button
            className="btnPrimary"
            onClick={() => {
              toast.success(`${shoe.name} added to your bag`);
            }}
          >
            Add to bag
          </button>
          <button
            className="btnGhost"
            onClick={() => {
              navigate(`/shoe/update/${shoe._id}`);
            }}
          >
            Edit
          </button>
          <button
            className="btnGhost"
            onClick={() => {
              navigate("/shoe");
            }}
          >
            Back to all shoes
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReadSingleShoe;
