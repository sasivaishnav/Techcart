import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./ProductManagement.css";
import SimpleHeader from "../../components/Header/SimpleHeader";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

export default function ProductManagement() {
  const [products, setProducts] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [search, setSearch] = useState("");

  const [showExportMenu, setShowExportMenu] = useState(false);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 5;

  const navigate = useNavigate();

  const loadProducts = () => {
  fetch("http://127.0.0.1:8000/products")
    .then((res) => res.json())
    .then((products) => {
      console.log(products);
      setProducts(products);
    })
    .catch((err) => {
      console.error(err);
    });
};

useEffect(() => {
  loadProducts();
}, []);

  const handleDelete = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this product?"
  );

  if (!confirmDelete) return;

  try {
    const response = await fetch(
      `http://127.0.0.1:8000/products/${id}`,
      {
        method: "DELETE",
      }
    );

    const data = await response.json();

    if (response.ok) {
      setProducts((prevProducts) =>
        prevProducts.filter(
          (product) => product.id !== id
        )
      );

      alert(data.message);
    } else {
      alert(data.detail);
    }
  } catch (error) {
    console.error(error);
    alert("Failed to delete product");
  }
};

  const filteredProducts = products.filter(
    (product) =>
      product.name
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  // Pagination Logic
  const indexOfLastProduct =
    currentPage * productsPerPage;

  const indexOfFirstProduct =
    indexOfLastProduct - productsPerPage;

  const currentProducts =
    filteredProducts.slice(
      indexOfFirstProduct,
      indexOfLastProduct
    );

  const totalPages = Math.ceil(
    filteredProducts.length / productsPerPage
  );

  const changePage = (page) => {
    setCurrentPage(page);
  };

  const exportCSV = () => {

  const headers = [
    "S.No",
    "Product Name",
    "Color",
    "Category",
    "Price",
    "Status",
    "Stock",
  ];

  const rows = filteredProducts.map((product, index) => [
    index + 1,
    product.name,
    product.color || "-",
    product.category,
    product.price,
    product.status,
    product.stock,
  ]);

  const csvContent = [
    headers,
    ...rows,
  ]
    .map((row) => row.join(","))
    .join("\n");

  const blob = new Blob([csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const link = document.createElement("a");

  link.href = URL.createObjectURL(blob);

  link.download = "TechCart_Products.csv";

  link.click();

  setShowExportMenu(false);

};

const exportPDF = () => {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("TechCart Product Report", 14, 20);

  autoTable(doc, {
    startY: 30,
    head: [[
      "S.No",
      "Product Name",
      "Color",
      "Category",
      "Price",
      "Status",
      "Stock",
    ]],
    body: filteredProducts.map((product, index) => [
      index + 1,
      product.name,
      product.color || "-",
      product.category,
      `₹${product.price}`,
      product.status,
      product.stock,
    ]),
  });

  doc.save("TechCart_Products.pdf");
  setShowExportMenu(false);
};

const exportExcel = () => {
  const exportData = filteredProducts.map((product) => ({
    ID: product.id,
    Name: product.name,
    Color: product.color || "-",
    Category: product.category,
    Price: product.price,
    Status: product.status,
    Stock: product.stock,
  }));

  const worksheet = XLSX.utils.json_to_sheet(exportData);
  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook, worksheet, "Products");

  const excelBuffer = XLSX.write(workbook, {
    bookType: "xlsx",
    type: "array",
  });

  const file = new Blob([excelBuffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  saveAs(file, "Products.xlsx");

  setShowExportMenu(false);
};

const uploadExcel = async () => {

  if (!selectedFile) {
    alert("Please select an Excel file.");
    return;
  }

  const formData = new FormData();
  formData.append("file", selectedFile);

  try {

    const response = await fetch(
      "http://127.0.0.1:8000/upload-products",
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.log(data);
      throw new Error(JSON.stringify(data.detail, null, 2));
    }

    alert(data.message);

    loadProducts();

  } catch (err) {

    alert(err.message);

  } finally {

    // Always clear the selected file
    setSelectedFile(null);

    // Clear the hidden input
    document.getElementById("excelUpload").value = "";

  }
};

  return (
    <>
  <SimpleHeader />
  <button
  onClick={() => navigate("/")}
  style={{
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "600",
    marginBottom: "20px",
  }}
>
  ← Back
</button>

<div className="pm-header">
  <h1>Product Management</h1>

  <p>
    Search and manage products ({filteredProducts.length} products)
  </p>
</div>

  <div className="pm-top">

  <input
    type="text"
    placeholder="Search by product name..."
    value={search}
    onChange={(e) => {
      setSearch(e.target.value);
      setCurrentPage(1);
    }}
  />

  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: "16px",
    }}
  >

    {/* Export Button */}
    <div style={{ position: "relative" }}>

      <button
        onClick={() => setShowExportMenu(!showExportMenu)}
        className="action-btn"
      >
        Export ▼
      </button>

      {showExportMenu && (
        <div
          style={{
            position: "absolute",
            top: "55px",
            right: 0,
            width: "180px",
            background: "white",
            border: "1px solid #ddd",
            borderRadius: "8px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
            zIndex: 100,
          }}
        >

          <button
            onClick={exportPDF}
            style={{
              width: "100%",
              padding: "12px",
              border: "none",
              background: "white",
              cursor: "pointer",
              textAlign: "left",
            }}
          >
            Export as PDF
          </button>

          <button
            onClick={exportCSV}
            style={{
              width: "100%",
              padding: "12px",
              border: "none",
              background: "white",
              cursor: "pointer",
              textAlign: "left",
            }}
          >
            Export as CSV
          </button>

          <button
            onClick={exportExcel}
            style={{
              width: "100%",
              padding: "12px",
              border: "none",
              background: "white",
              cursor: "pointer",
              textAlign: "left",
            }}
          >
            Export as (.xlsx)
          </button>

        </div>
      )}

    </div>

    {/* Hidden File Input */}
    <input
      type="file"
      id="excelUpload"
      accept=".xlsx,.xls"
      style={{ display: "none" }}
      onChange={(e) => setSelectedFile(e.target.files[0])}
    />

    {/* Upload Button */}
    <button
  className="action-btn"
  onClick={() => {

    console.log("selectedFile =", selectedFile);

    if (!selectedFile) {
      console.log("Opening file picker...");
      document.getElementById("excelUpload").click();
    } else {
      console.log("Uploading...");
      uploadExcel();
    }

  }}
>
  {selectedFile ? "Upload File" : "Upload Excel"}
</button>

    {/* Add Product */}
    <Link
      to="/add-product"
      className="action-btn"
    >
      + Add Product
    </Link>

  </div>

</div>

    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>S.No</th>
            <th>PRODUCT NAME</th>
            <th>COLOR</th>
            <th>CATEGORY</th>
            <th>PRICE</th>
            <th>STATUS</th>
            <th>STOCK</th>
            <th>ACTIONS</th>
          </tr>
        </thead>

        <tbody>
          {currentProducts.map(
            (product, index) => (
              <tr key={product.id}>
                <td>
                  {(currentPage - 1) *
                    productsPerPage +
                    index +
                    1}
                </td>

                <td className="product-name">
                  {product.name}
                </td>

                <td>
                  {product.color || "-"}
                </td>

                <td>
                  {product.category}
                </td>

                <td className="price-cell">
                  ₹
                  {Number(
                    product.price
                  ).toLocaleString(
                    "en-IN"
                  )}
                </td>

                <td>
                  <span
                    className={
                      product.status ===
                      "Inactive"
                        ? "status-inactive"
                        : "status-active"
                    }
                  >
                    {product.status ||
                      "Active"}
                  </span>
                </td>

                <td className="stock-cell">
                  {product.stock ?? "-"}
                </td>

                <td>
                  <div
  style={{
    display: "flex",
    gap: "10px",
  }}
>
  <button
    onClick={() =>
      navigate(`/edit-product/${product.id}`)
    }
    style={{
      background: "#2563eb",
      color: "white",
      border: "none",
      padding: "8px 14px",
      borderRadius: "8px",
      cursor: "pointer",
    }}
  >
    Edit
  </button>

  <button
  onClick={() => handleDelete(product.id)}
  style={{
    background: "#dc2626",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: "8px",
    cursor: "pointer",
  }}
>
  Delete
</button>
</div>
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
        <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "10px",
        marginTop: "30px",
        flexWrap: "wrap",
      }}
    >
      <button
       onClick={() => {
  if (currentPage > 1) {
    setCurrentPage(currentPage - 1);
  }
}}
        disabled={currentPage === 1}
        style={{
          padding: "10px 18px",
          border: "none",
          borderRadius: "8px",
          background:
            currentPage === 1
              ? "#cbd5e1"
              : "#1e293b",
          color: "white",
          cursor:
            currentPage === 1
              ? "not-allowed"
              : "pointer",
        }}
      >
        Previous
      </button>

      {Array.from(
        { length: totalPages },
        (_, index) => (
          <button
            key={index}
            onClick={() =>
              changePage(index + 1)
            }
            style={{
              width: "42px",
              height: "42px",
              borderRadius: "50%",
              border: "none",
              cursor: "pointer",
              fontWeight: "600",
              background:
                currentPage ===
                index + 1
                  ? "#2563eb"
                  : "#e2e8f0",
              color:
                currentPage ===
                index + 1
                  ? "white"
                  : "#1e293b",
            }}
          >
            {index + 1}
          </button>
        )
      )}

      <button
        onClick={() => {
  if (currentPage < totalPages) {
    setCurrentPage(currentPage + 1);
  }
}}
        disabled={
          currentPage === totalPages
        }
        style={{
          padding: "10px 18px",
          border: "none",
          borderRadius: "8px",
          background:
            currentPage === totalPages
              ? "#cbd5e1"
              : "#1e293b",
          color: "white",
          cursor:
            currentPage === totalPages
              ? "not-allowed"
              : "pointer",
        }}
      >
        Next
      </button>
    </div>
</>
  );
}