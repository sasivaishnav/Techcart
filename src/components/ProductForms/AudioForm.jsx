export default function AudioForm({
  form,
  errors,
  handleChange,
}) {
  const featureList = [
    "Active Noise Cancellation",
    "Transparency Mode",
    "Spatial Audio",
    "Voice Assistant",
    "Multipoint Connection",
    "Fast Charging",
    "Wireless Charging",
    "IPX7 Water Resistant",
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
        Audio Specifications
      </h2>

      <label>Bluetooth Version</label>

      <select
        name="bluetoothVersion"
        value={form.bluetoothVersion}
        onChange={handleChange}
        style={errorStyle("bluetoothVersion")}
      >
        <option value="">Select</option>
        <option>Bluetooth 5.0</option>
        <option>Bluetooth 5.1</option>
        <option>Bluetooth 5.2</option>
        <option>Bluetooth 5.3</option>
        <option>Bluetooth 5.4</option>
      </select>

      <Error field="bluetoothVersion" />

      <label>Driver Size</label>

      <select
        name="driverSize"
        value={form.driverSize}
        onChange={handleChange}
        style={errorStyle("driverSize")}
      >
        <option value="">Select</option>
        <option>6 mm</option>
        <option>8 mm</option>
        <option>10 mm</option>
        <option>11 mm</option>
        <option>12 mm</option>
      </select>

      <Error field="driverSize" />

      <label>Battery Life</label>

      <input
        type="text"
        name="batteryLife"
        placeholder="Up to 40 Hours"
        value={form.batteryLife}
        onChange={handleChange}
        style={errorStyle("batteryLife")}
      />

      <Error field="batteryLife" />
            <label>Ear Tip Size</label>

      <select
        name="earTipSize"
        value={form.earTipSize}
        onChange={handleChange}
        style={errorStyle("earTipSize")}
      >
        <option value="">Select</option>
        <option>Small</option>
        <option>Medium</option>
        <option>Large</option>
      </select>

      <Error field="earTipSize" />

      <label>Water Resistance</label>

      <select
        name="waterResistance"
        value={form.waterResistance}
        onChange={handleChange}
        style={errorStyle("waterResistance")}
      >
        <option value="">Select</option>
        <option>IPX4</option>
        <option>IPX5</option>
        <option>IPX6</option>
        <option>IPX7</option>
      </select>

      <Error field="waterResistance" />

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
              alignItems: "center",
              gap: "10px",
              background: "#f8fafc",
              border: "1px solid #e2e8f0",
              padding: "10px",
              borderRadius: "8px",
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