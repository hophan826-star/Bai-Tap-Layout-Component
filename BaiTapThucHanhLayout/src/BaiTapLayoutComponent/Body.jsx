import React from "react";
import Banner from "./Banner";
import Item from "./Item";

export default function Body() {
  return (
    <div className="container px-lg-5">
      <Banner />
      <div className="row">
        <Item />
        <Item />
        <Item />
        <Item />
      </div>
    </div>
  );
}
