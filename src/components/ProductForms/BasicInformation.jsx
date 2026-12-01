export default function BasicInformation({
  form,
  errors,
  handleChange,
  handleImage,
}) {
  const smartphoneBrands = [
    "Apple",
    "Samsung",
    "Google",
    "OnePlus",
    "Xiaomi",
    "Nothing",
    "Motorola",
    "Vivo",
    "OPPO",
  ];

  const laptopBrands = [
    "Apple",
    "Dell",
    "HP",
    "Lenovo",
    "ASUS",
    "Acer",
    "MSI",
    "Samsung",
  ];

  const audioBrands = [
    "Sony",
    "JBL",
    "Bose",
    "Apple",
    "Samsung",
    "Sennheiser",
    "Nothing",
    "Boat",
    "Realme",
  ];

  let brands = [];

  if (form.category === "Smartphone") {
    brands = smartphoneBrands;
  } else if (form.category === "Laptop") {
    brands = laptopBrands;
  } else if (form.category === "Audio") {
    brands = audioBrands;
  }

  const errorStyle = (field) => ({
    border: errors?.[field]
      ? "2px solid #dc2626"
      : "1px solid #d1d5db",
  });

  const Error = ({ field }) =>
    errors?.[field] ? (
      <p
        style={{
          color: "#dc2626",
          fontSize: "13px",
          marginTop: "4px",
          marginBottom: "12px",
          fontWeight: "500",
        }}
      >
        {errors[field]}
      </p>
    ) : null;

  return (
    <>
      <label>Product Name</label>

      <input
        type="text"
        name="name"
        value={form.name}
        placeholder="Enter Product Name"
        onChange={handleChange}
        style={errorStyle("name")}
      />

      <Error field="name" />

      <label>Category</label>

      <select
        name="category"
        value={form.category}
        onChange={handleChange}
        style={errorStyle("category")}
      >
        <option value="">
          Select Category
        </option>

        <option value="Smartphone">
          Smartphone
        </option>

        <option value="Laptop">
          Laptop
        </option>

        <option value="Audio">
          Audio
        </option>
      </select>

      <Error field="category" />

      {form.category && (
        <>
          <label>Brand</label>

          <select
            name="brand"
            value={form.brand}
            onChange={handleChange}
            style={errorStyle("brand")}
          >
            <option value="">
              Select Brand
            </option>

            {brands.map((brand) => (
              <option
                key={brand}
                value={brand}
              >
                {brand}
              </option>
            ))}
          </select>

          <Error field="brand" />
        </>
      )}
            <label>Colour</label>

      <select
        name="color"
        value={form.color}
        onChange={handleChange}
        style={errorStyle("color")}
      >
        <option value="">
          Select Colour
        </option>

        <option>Black</option>
        <option>White</option>
        <option>Blue</option>
        <option>Silver</option>
        <option>Grey</option>
        <option>Gold</option>
        <option>Green</option>
        <option>Purple</option>
        <option>Red</option>
      </select>

      <Error field="color" />

      <label>Price</label>

      <input
        type="number"
        name="price"
        value={form.price}
        placeholder="Enter Price"
        onChange={handleChange}
        style={errorStyle("price")}
      />

      <Error field="price" />

      <label>Status</label>

      <select
        name="status"
        value={form.status}
        onChange={handleChange}
      >
        <option value="Active">
          Active
        </option>

        <option value="Inactive">
          Inactive
        </option>
      </select>

      <label>Stock</label>

      <input
        type="number"
        name="stock"
        value={form.stock}
        placeholder="Enter Stock Quantity"
        onChange={handleChange}
        style={errorStyle("stock")}
      />

      <Error field="stock" />

      <label>Description</label>

      <textarea
        rows="5"
        name="description"
        value={form.description}
        placeholder="Enter Product Description"
        onChange={handleChange}
        style={errorStyle("description")}
      />

      <Error field="description" />

      <label>Product Image</label>

      <input
        type="file"
        accept="image/*"
        onChange={handleImage}
        style={errorStyle("image")}
      />

      <Error field="image" />
    </>
  );
}