from fastapi.testclient import TestClient
from main import app

client = TestClient(app)


def test_home():
    response = client.get("/")

    assert response.status_code == 200
    assert response.json()["message"] == "TechCart Backend Running"


def test_login():

    response = client.post(
        "/login",
        json={
            "username": "admin",
            "password": "admin123"
        }
    )

    assert response.status_code == 200

    data = response.json()

    assert "access_token" in data
    assert data["token_type"] == "bearer"
    assert "user" in data
    
def test_invalid_login():

    response = client.post(
        "/login",
        json={
            "username": "wronguser",
            "password": "wrongpassword"
        }
    )

    assert response.status_code == 401
    assert response.json()["detail"] == "Invalid Username or Password"

def test_get_products():

    response = client.get("/products")

    assert response.status_code == 200

    data = response.json()

    assert isinstance(data, list)
    
def test_get_single_product():

    response = client.get("/products/1")

    assert response.status_code == 200

    data = response.json()

    assert data["id"] == 1
    
def test_product_not_found():

    response = client.get("/products/999999")

    assert response.status_code == 404
    assert response.json()["detail"] == "Product not found"
    
def test_add_product():

    product = {
        "id": 5001,
        "name": "Unit Test Phone",
        "brand": "TestBrand",
        "color": "Black",
        "category": "Smartphone",
        "price": 10000,
        "status": "Available",
        "stock": 10,
        "description": "Testing Product",
        "image": "https://example.com/image.jpg",

        "displaySize": "6.5 inch",
        "displayType": "AMOLED",
        "rearCamera": "50 MP",
        "frontCamera": "16 MP",

        "screenSize": "",
        "displayQuality": "",
        "graphics": "",
        "os": "",

        "storage": "128 GB",
        "ram": "8 GB",
        "processor": "Snapdragon",
        "battery": "5000 mAh",

        "bluetoothVersion": "",
        "driverSize": "",
        "batteryLife": "",
        "earTipSize": "",
        "waterResistance": "",

        "features": ["5G", "Fast Charging"],
        "included": ["Charger", "Cable"],

        "warranty": True,
        "freeShipping": True,
        "returnAvailable": True
    }

    response = client.post("/products", json=product)

    assert response.status_code == 200
    assert response.json()["message"] == "Product added successfully"
    
def test_update_product():

    product = {
        "id": 5001,
        "name": "Updated Test Phone",
        "brand": "TestBrand",
        "color": "Blue",
        "category": "Smartphone",
        "price": 12000,
        "status": "Available",
        "stock": 20,
        "description": "Updated Product",
        "image": "https://example.com/image.jpg",

        "displaySize": "6.7 inch",
        "displayType": "AMOLED",
        "rearCamera": "64 MP",
        "frontCamera": "32 MP",

        "screenSize": "",
        "displayQuality": "",
        "graphics": "",
        "os": "",

        "storage": "256 GB",
        "ram": "12 GB",
        "processor": "Snapdragon 8",
        "battery": "5500 mAh",

        "bluetoothVersion": "",
        "driverSize": "",
        "batteryLife": "",
        "earTipSize": "",
        "waterResistance": "",

        "features": ["5G"],
        "included": ["Cable"],

        "warranty": True,
        "freeShipping": False,
        "returnAvailable": True
    }

    response = client.put("/products/5001", json=product)

    assert response.status_code == 200
    assert response.json()["message"] == "Product updated successfully"
    
def test_delete_product():

    response = client.delete("/products/5001")

    assert response.status_code == 200
    assert response.json()["message"] == "Product deleted successfully"

def test_place_order():

    order = {
        "user_id": 1,
        "payment_method": "Cash on Delivery",
        "delivery_address": "Bangalore",
        "items": [
            {
                "product_id": 1,
                "quantity": 1
            }
        ]
    }

    response = client.post("/place-order", json=order)

    assert response.status_code == 200

    data = response.json()

    assert data["message"] == "Order placed successfully."
    assert "order_id" in data
    assert data["status"] == "Booked"
    
def test_get_orders():

    response = client.get("/orders/1")

    assert response.status_code == 200

    orders = response.json()

    assert isinstance(orders, list)
    
def test_cancel_order():

    order = {
        "user_id": 1,
        "payment_method": "Cash on Delivery",
        "delivery_address": "Bangalore",
        "items": [
            {
                "product_id": 1,
                "quantity": 1
            }
        ]
    }

    place_response = client.post("/place-order", json=order)
    assert place_response.status_code == 200

    order_id = place_response.json()["order_id"]

    cancel_response = client.put(f"/orders/{order_id}/cancel")

    assert cancel_response.status_code == 200
    assert cancel_response.json()["message"] == "Order cancelled successfully."
    
from database import get_connection

def test_add_review():

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        "DELETE FROM reviews WHERE user_id=%s AND product_id=%s",
        (1, 1)
    )

    conn.commit()
    cursor.close()
    conn.close()

    review = {
        "product_id": 1,
        "user_id": 1,
        "username": "testuser",
        "rating": 5,
        "review": "Excellent product."
    }

    response = client.post("/reviews", json=review)

    assert response.status_code == 200
    
def test_duplicate_review():

    review = {
        "product_id": 1,
        "user_id": 1,
        "username": "testuser",
        "rating": 5,
        "review": "Excellent product."
    }

    response = client.post("/reviews", json=review)

    assert response.status_code == 400
    assert response.json()["detail"] == "You have already reviewed this product."