export default function LaptopForm({
  form,
  errors,
  handleChange,
}) {
  const featureList = [
    "Backlit Keyboard",
    "Fingerprint Reader",
    "Touch Screen",
    "Thunderbolt 4",
    "Wi-Fi 7",
    "Bluetooth 5.4",
    "Webcam Privacy Shutter",
    "Fast Charging",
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
        Laptop Specifications
      </h2>

      <label>Screen Size</label>

      <select
        name="screenSize"
        value={form.screenSize}
        onChange={handleChange}
        style={errorStyle("screenSize")}
      >
        <option value="">Select</option>
        <option>13 inch</option>
        <option>14 inch</option>
        <option>15.6 inch</option>
        <option>16 inch</option>
        <option>17 inch</option>
      </select>

      <Error field="screenSize" />

      <label>Display Quality</label>

      <select
        name="displayQuality"
        value={form.displayQuality}
        onChange={handleChange}
        style={errorStyle("displayQuality")}
      >
        <option value="">Select</option>
        <option>HD</option>
        <option>Full HD</option>
        <option>2K</option>
        <option>4K UHD</option>
        <option>OLED</option>
        <option>Mini LED</option>
      </select>

      <Error field="displayQuality" />

      <label>Processor / Chip</label>

      <input
        type="text"
        name="processor"
        placeholder="Intel Core Ultra 7 / Apple M4"
        value={form.processor}
        onChange={handleChange}
        style={errorStyle("processor")}
      />

      <Error field="processor" />

      <label>RAM</label>

      <select
        name="ram"
        value={form.ram}
        onChange={handleChange}
        style={errorStyle("ram")}
      >
        <option value="">Select</option>
        <option>8 GB</option>
        <option>16 GB</option>
        <option>24 GB</option>
        <option>32 GB</option>
        <option>64 GB</option>
      </select>

      <Error field="ram" />

      <label>Storage</label>

      <select
        name="storage"
        value={form.storage}
        onChange={handleChange}
        style={errorStyle("storage")}
      >
        <option value="">Select</option>
        <option>256 GB SSD</option>
        <option>512 GB SSD</option>
        <option>1 TB SSD</option>
        <option>2 TB SSD</option>
      </select>

      <Error field="storage" />
            <label>Graphics</label>

      <input
        type="text"
        name="graphics"
        placeholder="NVIDIA RTX 5070 / Integrated"
        value={form.graphics}
        onChange={handleChange}
        style={errorStyle("graphics")}
      />

      <Error field="graphics" />

      <label>Operating System</label>

      <select
        name="os"
        value={form.os}
        onChange={handleChange}
        style={errorStyle("os")}
      >
        <option value="">Select</option>
        <option>Windows 11</option>
        <option>macOS</option>
        <option>Linux</option>
      </select>

      <Error field="os" />

      <label>Battery Backup</label>

      <input
        type="text"
        name="battery"
        placeholder="Up to 18 Hours"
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
            "repeat(auto-fit,minmax(220px,1fr))",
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
              checked={form.features?.includes(feature)}
              onChange={() => toggleFeature(feature)}
            />

            {feature}
          </label>
        ))}
      </div>
    </>
  );
}