import json
import mysql.connector

conn = mysql.connector.connect(
    host="localhost",
    user="root",
    password="",
    database="techcart",
)

cursor = conn.cursor()

with open("products.json", "r") as file:
    products = json.load(file)

sql = """
INSERT INTO products(

    id,
    name,
    brand,
    color,
    category,
    price,
    status,
    stock,
    description,
    image,

    displaySize,
    displayType,
    rearCamera,
    frontCamera,

    screenSize,
    displayQuality,
    graphics,
    os,

    storage,
    ram,
    processor,
    battery,

    bluetoothVersion,
    driverSize,
    batteryLife,
    earTipSize,
    waterResistance,

    features,
    included

)

VALUES(

%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,

%s,%s,%s,%s,

%s,%s,%s,%s,

%s,%s,%s,%s,

%s,%s,%s,%s,%s,

%s,%s

)
"""
for product in products:

    values = (

        product["id"],
        product["name"],
        product.get("brand", ""),
        product.get("color", ""),
        product["category"],
        product["price"],
        product.get("status", "Active"),
        product["stock"],
        product["description"],
        product["image"],

        # Smartphone
        product.get("displaySize", ""),
        product.get("displayType", ""),
        product.get("rearCamera", ""),
        product.get("frontCamera", ""),

        # Laptop
        product.get("screenSize", ""),
        product.get("displayQuality", ""),
        product.get("graphics", ""),
        product.get("os", ""),

        # Shared
        product.get("storage", ""),
        product.get("ram", ""),
        product.get("processor", ""),
        product.get("battery", ""),

        # Audio
        product.get("bluetoothVersion", ""),
        product.get("driverSize", ""),
        product.get("batteryLife", ""),
        product.get("earTipSize", ""),
        product.get("waterResistance", ""),

        json.dumps(product.get("features", [])),
        json.dumps(product.get("included", [])),
    )

    cursor.execute(sql, values)
    conn.commit()

print(f"{cursor.rowcount} products inserted successfully!")

cursor.close()
conn.close()