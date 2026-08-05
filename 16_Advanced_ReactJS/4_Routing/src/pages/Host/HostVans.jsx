import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function HostVans() {
  const [hostVans, setHostVans] = useState([]);

  useEffect(() => {
    fetch(`/api/host/vans`)
      .then((res) => res.json())
      .then((data) => {
        // console.log(data.vans);
        setHostVans(data.vans);
      });
  }, []);
  const hostVanElements = hostVans.map((hostVan) => {
    return (
      <Link
        to={`/host/vans/${hostVan.id}`}
        className="host-van-link-wrapper"
        key={hostVan.id}
      >
        <div className="host-van-single" key={hostVan.id}>
          <img src={hostVan.imageUrl} />
          <div className="host-van-info">
            <h3>{hostVan.name}</h3>
            <p>
              {hostVan.price}
              <span>/day</span>
            </p>
          </div>
        </div>
      </Link>
    );
  });
  return (
    <section>
        <h1 className="host-vans-tile">Your listed Vans</h1>
        <div className="host-vans-list">
                {
                    hostVans.length > 0 ? (<section>
                            {hostVanElements}
                    </section>): (<h2>
                        Loading...
                    </h2>)
                }
        </div>
    </section>
  );
}

export default HostVans;
