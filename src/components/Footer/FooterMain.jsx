import React from "react";
import ListsRow from "../shared/ListsRow";

const services = [
  {
    icon: "/descarga2.jpg",
    item: "Service 1",
  },
];
const services2 = [
  { item: "Service 1" },
  { item: "Service 2" },
  { item: "Service 3" },
];
const services3 = [{ item: "Service 1" }, { item: "Service 3" }];

const services4 = [
  { item: "Service 1" },
  { item: "Service 2" },
  { item: "Service 2" },
];

const services5 = [
  { item: "Service 1" },
  { item: "Service 1" },
  { item: "Service 1" },
  { item: "Service 1" },
  { item: "Service 1" },
];

const FooterMain = () => {
  return (
    <div className="d-flex justify-content-between ">
      <ListsRow item={services} />
      <ListsRow item={services2} />
      <ListsRow item={services3} />
      <ListsRow item={services4} />
      <ListsRow item={services5} />
    </div>
  );
};

export default FooterMain;
