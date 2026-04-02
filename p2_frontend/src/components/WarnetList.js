import { useEffect, useState } from "react";

function WarnetList() {
  const [warnets, setWarnets] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/api/warnets")
    .then(res => res.json())
    .then(data => setWarnets(data))
    .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h2>Data Layanan Warnet</h2>

      {warnets.length === 0 ? (
        <p>Tidak ada data</p>
      ) : (
        warnets.map((warnet) => (
          <div key={warnet.id}>
            <p>Service: {warnet.service}</p>
            <p>Harga: {warnet.harga}</p>
            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default WarnetList;