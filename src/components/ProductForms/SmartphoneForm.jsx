export default function SmartphoneForm({
  form,
  errors,
  handleChange,
}) {
  const featureList = [
    "5G",
    "NFC",
    "Face Unlock",
    "Wireless Charging",
    "Fast Charging",
    "IP68 Water Resistant",
    "Dual SIM",
    "eSIM",
  ];

  const toggleFeature = (feature) => {
    const features = form.features || [];

    if (features.includes(feature)) {
      handleChange({
        target: {
          name: "features",
          value: features.filter(
            (item) => item !== feature
          ),
        },
      });
    } else {
      handleChange({
        target: {
          name: "features",
          value: [...features, feature],
        },
      });
    }
  };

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
        }}
      >
        {errors[field]}
      </p>
    ) : null;

  return (
    <>
      <h2
        style={{
          marginTop: "35px",
          color: "#2563eb",
          borderBottom: "2px solid #2563eb",
          paddingBottom: "8px",
        }}
      >
        Smartphone Specifications
      </h2>

      <label>Display Size</label>

      <select
        name="displaySize"
        value={form.displaySize}
        onChange={handleChange}
        style={errorStyle("displaySize")}
      >
        <option value="">Select</option>
        <option>5.8"</option>
        <option>6.1"</option>
        <option>6.3"</option>
        <option>6.5"</option>
        <option>6.7"</option>
        <option>6.9"</option>
      </select>

      <Error field="displaySize" />

      <label>Display Type</label>

      <select
        name="displayType"
        value={form.displayType}
        onChange={handleChange}
        style={errorStyle("displayType")}
      >
        <option value="">Select</option>
        <option>LCD</option>
        <option>OLED</option>
        <option>AMOLED</option>
        <option>LTPO OLED</option>
      </select>

      <Error field="displayType" />

      <label>Storage</label>

      <select
        name="storage"
        value={form.storage}
        onChange={handleChange}
        style={errorStyle("storage")}
      >
        <option value="">Select</option>
        <option>128 GB</option>
        <option>256 GB</option>
        <option>512 GB</option>
        <option>1 TB</option>
      </select>

      <Error field="storage" />

      <label>RAM</label>

      <select
        name="ram"
        value={form.ram}
        onChange={handleChange}
        style={errorStyle("ram")}
      >
        <option value="">Select</option>
        <option>8 GB</option>
        <option>12 GB</option>
        <option>16 GB</option>
      </select>

      <Error field="ram" />

      <label>Processor</label>

      <input
        type="text"
        name="processor"
        value={form.processor}
        placeholder="Snapdragon 8 Elite / Apple A19 Pro"
        onChange={handleChange}
        style={errorStyle("processor")}
      />

      <Error field="processor" />
            <label>Rear Camera</label>

      <input
        type="text"
        name="rearCamera"
        placeholder="200 MP"
        value={form.rearCamera}
        onChange={handleChange}
        style={errorStyle("rearCamera")}
      />

      <Error field="rearCamera" />

      <label>Front Camera</label>

      <input
        type="text"
        name="frontCamera"
        placeholder="12 MP"
        value={form.frontCamera}
        onChange={handleChange}
        style={errorStyle("frontCamera")}
      />

      <Error field="frontCamera" />

      <label>Battery</label>

      <input
        type="text"
        name="battery"
        placeholder="5000 mAh"
        value={form.battery}
        onChange={handleChange}
        style={errorStyle("battery")}
      />

      <Error field="battery" />

      <label>Features</label>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(220px,1fr))",
          gap: "12px",
          marginBottom: "25px",
        }}
      >
        {featureList.map((feature) => (
          <label
            key={feature}
            style={{
              display: "flex",
              gap: "10px",
              alignItems: "center",
              background: "#f8fafc",
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #e2e8f0",
              cursor: "pointer",
            }}
          >
            <input
              type="checkbox"
              checked={
                form.features?.includes(feature)
              }
              onChange={() =>
                toggleFeature(feature)
              }
            />

            {feature}
          </label>
        ))}
      </div>
    </>
  );
}