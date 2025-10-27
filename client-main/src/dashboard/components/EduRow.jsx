//
import React from "react";

const EduRow = ({ school, degree, from, to, current, onDelete }) => {
  return (
    <tr>
      <td>{school}</td>
      <td className="hide-sm">{degree}</td>
      <td className="hide-sm">
        {from} - {current ? "Present" : to}
      </td>
      <td>
        <button className="btn btn-danger" onClick={onDelete}>
          Delete
        </button>
      </td>
    </tr>
  );
};

export default EduRow;
