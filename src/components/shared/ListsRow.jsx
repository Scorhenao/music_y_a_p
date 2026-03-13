import React from "react";

const ListsRow = ({ item }) => {
  return (
    <div className="d-flex flex-column align-items-center gap-1">
      <img src={item[0].icon} />
      {item.map((service, index) => (
        <p key={`${service.item}-${index}`}>{service.item}</p>
      ))}
    </div>
  );
};

export default ListsRow;
