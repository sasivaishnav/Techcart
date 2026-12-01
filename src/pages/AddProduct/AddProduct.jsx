import { useState } from "react";
import { useNavigate } from "react-router-dom";

import SimpleHeader from "../../components/Header/SimpleHeader";

import BasicInformation from "../../components/ProductForms/BasicInformation";
import SmartphoneForm from "../../components/ProductForms/SmartphoneForm";
import LaptopForm from "../../components/ProductForms/LaptopForm";
import AudioForm from "../../components/ProductForms/AudioForm";

import "./AddProduct.css";

export default function AddProduct() {
  const navigate = useNavigate();

  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    // Basic Information

    name: "",
    brand: "",
    color: "",
    category: "",
    price: "",
    status: "Active",
    stock: "",
    description: "",
    image: "",

    // Smartphone

    displaySize: "",
    displayType: "",
    rearCamera: "",
    frontCamera: "",

    // Laptop

    screenSize: "",
    displayQuality: "",
    graphics: "",
    os: "",

    // Shared

    storage: "",
    ram: "",
    processor: "",
    battery: "",

    // Audio

    bluetoothVersion: "",
    driverSize: "",
    batteryLife: "",
    earTipSize: "",
    waterResistance: "",

    // Features

    features: [],

    // Services

    warranty: false,
    freeShipping: false,
    returnAvailable: false,
  });
    const handleChange = (e) => {
    const { name, value } = e.target;

    if (
      name === "features" &&
      Array.isArray(value)
    ) {
      setForm((prev) => ({
        ...prev,
        features: value,
      }));

      return;
    }

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear validation error when user edits the field
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleCheckbox = (e) => {
  const { name, checked } = e.target;

  setForm((prev) => ({
    ...prev,
    [name]: checked,
  }));
};

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setForm((prev) => ({
        ...prev,
        image: reader.result,
      }));

      setErrors((prev) => ({
        ...prev,
        image: "",
      }));
    };

    reader.readAsDataURL(file);
  };

  const validateForm = () => {
    const newErrors = {};

    // Basic Information

    if (!form.name.trim())
      newErrors.name = "This field is mandatory";

    if (!form.brand)
      newErrors.brand = "This field is mandatory";

    if (!form.color)
      newErrors.color = "This field is mandatory";

    if (!form.category)
      newErrors.category = "This field is mandatory";

    if (!form.price)
      newErrors.price = "This field is mandatory";

    if (!form.stock)
      newErrors.stock = "This field is mandatory";

    if (!form.description.trim())
      newErrors.description =
        "This field is mandatory";

    if (!form.image)
      newErrors.image =
        "Please upload an image";

    // Smartphone

    if (form.category === "Smartphone") {
      [
        "displaySize",
        "displayType",
        "storage",
        "ram",
        "processor",
        "rearCamera",
        "frontCamera",
        "battery",
      ].forEach((field) => {
        if (!form[field]) {
          newErrors[field] =
            "This field is mandatory";
        }
      });
    }

    // Laptop

    if (form.category === "Laptop") {
      [
        "screenSize",
        "displayQuality",
        "processor",
        "ram",
        "storage",
        "graphics",
        "os",
        "battery",
      ].forEach((field) => {
        if (!form[field]) {
          newErrors[field] =
            "This field is mandatory";
        }
      });
    }

    // Audio

    if (form.category === "Audio") {
      [
        "bluetoothVersion",
        "driverSize",
        "batteryLife",
        "earTipSize",
        "waterResistance",
      ].forEach((field) => {
        if (!form[field]) {
          newErrors[field] =
            "This field is mandatory";
        }
      });
    }

    setErrors(newErrors);

    return (
      Object.keys(newErrors).length === 0
    );
  };
    const handleSubmit = async (e) => {
  e.preventDefault();

  if (!validateForm()) return;

  const newProduct = {
  ...form,
  id: Math.floor(Math.random() * 1000000),
  price: Number(form.price),
  stock: Number(form.stock),
};

console.log("Sending ID:", newProduct.id);
console.log("Sending product:", newProduct);

try {
    console.log("Sending product:", newProduct);
  const response = await fetch("http://127.0.0.1:8000/products", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newProduct),
  });

  console.log("Status:", response.status);

  const text = await response.text();
  console.log("Response:", text);

  if (!response.ok) {
  throw new Error(text);
}

navigate("/product-management");
} catch (err) {
  console.error(err);
  alert(err.message);
}
};

  return (
    <>
      <SimpleHeader />

      <div
        style={{
          maxWidth: "1200px",
          margin: "30px auto",
          padding: "0 20px",
        }}
      >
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

        <div className="add-product-container">
          <div className="add-product-card">
            <h1>Add Product</h1>

            <form
              onSubmit={handleSubmit}
              noValidate
            >
              <BasicInformation
                form={form}
                errors={errors}
                handleChange={handleChange}
                handleImage={handleImage}
              />

              {form.category === "" && (
                <div
                  style={{
                    marginTop: "25px",
                    padding: "25px",
                    textAlign: "center",
                    background: "#f8fafc",
                    borderRadius: "12px",
                    border:
                      "1px dashed #94a3b8",
                    color: "#64748b",
                    fontWeight: "600",
                  }}
                >
                  Select a category to
                  view its specifications.
                </div>
              )}

              {form.category ===
                "Smartphone" && (
                <SmartphoneForm
                  form={form}
                  errors={errors}
                  handleChange={
                    handleChange
                  }
                />
              )}

              {form.category ===
                "Laptop" && (
                <LaptopForm
                  form={form}
                  errors={errors}
                  handleChange={
                    handleChange
                  }
                />
              )}

              {form.category ===
                "Audio" && (
                <AudioForm
                  form={form}
                  errors={errors}
                  handleChange={
                    handleChange
                  }
                />
              )}

              <div
  style={{
    marginTop: "30px",
    background: "#f8fafc",
    padding: "20px",
    borderRadius: "10px",
  }}
>
  <h3>Services</h3>

  <label
    style={{
      display: "block",
      marginBottom: "12px",
    }}
  >
    <input
      type="checkbox"
      name="warranty"
      checked={form.warranty}
      onChange={handleCheckbox}
    />
    {" "}1 Year Warranty
  </label>

  <label
    style={{
      display: "block",
      marginBottom: "12px",
    }}
  >
    <input
      type="checkbox"
      name="freeShipping"
      checked={form.freeShipping}
      onChange={handleCheckbox}
    />
    {" "}Free Shipping
  </label>

  <label
    style={{
      display: "block",
    }}
  >
    <input
      type="checkbox"
      name="returnAvailable"
      checked={form.returnAvailable}
      onChange={handleCheckbox}
    />
    {" "}30-Day Returns
  </label>
</div>
                            <button
                type="submit"
                className="save-btn"
                style={{
                  marginTop: "35px",
                  width: "100%",
                  padding: "15px",
                  background: "#2563eb",
                  color: "white",
                  border: "none",
                  borderRadius: "10px",
                  fontSize: "16px",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                Save Product
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
