import React from "react";
import { Link } from "react-router-dom";
import "../NotFound/NotFound.css";
const NotFound = () => {
  return (
    <div>
      <p className="flex justify-end m-1 mr-2">
        <Link>
          {" "}
          <button className="rounded bg-[#001227] text-white font-semibold px-2 py-1  mt-1">
            Back
          </button>
        </Link>
      </p>
      <div className="not_found">
        <h1>404</h1>
        <p>NOT FOUND</p>
      </div>
    </div>
  );
};

export default NotFound;
