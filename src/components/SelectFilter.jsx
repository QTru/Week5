import React, { useState, useEffect } from "react";

function SelectFilter() {
  const [originalData, setOriginalData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const url = "./list.json";

  useEffect(() => {
    (async () => {
      let response = await fetch(url);
      let data = await response.json();

      setOriginalData(data);
    })();
  }, []);

  const handleChange = (event) => {
    let filterString = event.target.value;
    setFilteredData(
      originalData.filter((data) => data.title.includes(filterString)),
    );
  };

  return (
    <div>
      <input
        type="text"
        name=""
        id=""
        placeholder="Enter filter"
        onChange={handleChange}
      />
      <select
        name=""
        id=""
        onChange={(event) =>
          console.log(
            `Title: ${event.target.value}\nBody: ${event.target.innerText}`,
          )
        }
      >
        {filteredData.map((data) => (
          <option key={data.id} value={data.title}>
            {data.body}
          </option>
        ))}
      </select>
    </div>
  );
}

export default SelectFilter;
