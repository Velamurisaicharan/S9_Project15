import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function ProductsBased({ setRole }) {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  const logout = () => {
    localStorage.removeItem("role");
    setRole(null);
    navigate("/");
  };

  return (
    <div className="bg-light min-vh-100">

      {/* Header */}
      <div className="bg-dark bg-gradient text-white py-4 shadow">
        <div className="container d-flex justify-content-between align-items-center">
          <h2 className="fw-bold mb-0">🛒 Admin - Product List</h2>
          <button className="btn btn-outline-light rounded-pill px-4" onClick={logout}>
            Logout
          </button>
        </div>
      </div>

      {/* Products Section */}
      <div className="container py-5">
        <div className="row g-4">
          {products.map((product) => (
            <div key={product.id} className="col-sm-6 col-md-4 col-lg-3">
              <div className="card h-100 border-0 shadow-lg rounded-4 overflow-hidden">

                {/* Product Image */}
                <div className="bg-white text-center p-3">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="img-fluid"
                    style={{ height: "180px", objectFit: "contain" }}
                  />
                </div>

                <div className="card-body d-flex flex-column">
                  <h6 className="card-title fw-semibold text-truncate">
                    {product.title}
                  </h6>

                  <span className="badge bg-success fs-6 mb-3">
                    ${product.price}
                  </span>

                  <button className="btn btn-primary mt-auto rounded-pill">
                    View Details
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export default ProductsBased;