from wsgiref import headers

from fastapi import Depends, FastAPI, HTTPException
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from database import get_connection
from fastapi.security import OAuth2PasswordBearer
from jose import jwt, JWTError
from fastapi import UploadFile, File
from passlib.hash import bcrypt
from openpyxl import load_workbook
from auth import SECRET_KEY, ALGORITHM
from auth import (
    hash_password,
    verify_password,
    create_access_token,
)
import json

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="login")

app = FastAPI()

# =====================================================
# Models
# =====================================================

class Product(BaseModel):
    id: int

    # Basic Information
    name: str
    brand: str
    color: str
    category: str
    price: float
    status: str
    stock: int
    description: str
    image: str

    # Smartphone
    displaySize: str = ""
    displayType: str = ""
    rearCamera: str = ""
    frontCamera: str = ""

    # Laptop
    screenSize: str = ""
    displayQuality: str = ""
    graphics: str = ""
    os: str = ""

    # Shared
    storage: str = ""
    ram: str = ""
    processor: str = ""
    battery: str = ""

    # Audio
    bluetoothVersion: str = ""
    driverSize: str = ""
    batteryLife: str = ""
    earTipSize: str = ""
    waterResistance: str = ""

    # Arrays
    features: list = []
    included: list = []
    
    warranty: bool = False
    freeShipping: bool = False
    returnAvailable: bool = False


class RegisterUser(BaseModel):
    name: str
    username: str
    email: str
    password: str
    role: str = "user"


class LoginUser(BaseModel):
    username: str
    password: str
    
class OrderItem(BaseModel):
    product_id: int
    quantity: int

class OrderRequest(BaseModel):
    user_id: int
    payment_method: str
    delivery_address: str
    items: list[OrderItem]
    
class StatusUpdate(BaseModel):
    status: str

class RegisterRequest(BaseModel):
    name: str
    username: str
    email: str
    password: str
    
# =====================================================
# Review Models
# =====================================================

class ReviewRequest(BaseModel):
    product_id: int
    user_id: int
    username: str
    rating: int
    review: str


class ReviewUpdate(BaseModel):
    rating: int
    review: str

# =====================================================
# CORS
# =====================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# =====================================================
# Home
# =====================================================

@app.get("/")
def home():
    return {
        "message": "TechCart Backend Running"
    }


# =====================================================
# Products
# =====================================================

@app.get("/products")
def get_products():

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT * FROM products")

    products = cursor.fetchall()

    for product in products:

        if product["included"]:
            product["included"] = json.loads(product["included"])
        else:
            product["included"] = []

        if product["features"]:
            product["features"] = json.loads(product["features"])
        else:
            product["features"] = []

    cursor.close()
    conn.close()

    return products


@app.post("/products")
def add_product(product: Product):

    conn = get_connection()
    cursor = conn.cursor()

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
        included,
        warranty,
        freeShipping,
        returnAvailable
    )

    VALUES(
        %s,%s,%s,%s,%s,%s,%s,%s,%s,%s,

        %s,%s,%s,%s,

        %s,%s,%s,%s,

        %s,%s,%s,%s,

        %s,%s,%s,%s,%s,

        %s,%s,%s,%s,%s
    )
    """

    values = (
        product.id,
        product.name,
        product.brand,
        product.color,
        product.category,
        product.price,
        product.status,
        product.stock,
        product.description,
        product.image,

        product.displaySize,
        product.displayType,
        product.rearCamera,
        product.frontCamera,

        product.screenSize,
        product.displayQuality,
        product.graphics,
        product.os,

        product.storage,
        product.ram,
        product.processor,
        product.battery,

        product.bluetoothVersion,
        product.driverSize,
        product.batteryLife,
        product.earTipSize,
        product.waterResistance,

        json.dumps(product.features),
        json.dumps(product.included),
        product.warranty,
        product.freeShipping,
        product.returnAvailable,
    )

    cursor.execute(sql, values)

    conn.commit()

    cursor.close()
    conn.close()

    return {
        "message": "Product added successfully"
    }


# =====================================================
# Register
# =====================================================

@app.post("/register")
def register(user: RegisterUser):

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute(
        """
        SELECT *
        FROM users
        WHERE username=%s
        OR email=%s
        """,
        (
            user.username,
            user.email,
        ),
    )

    existing = cursor.fetchone()

    if existing:

        cursor.close()
        conn.close()

        raise HTTPException(
            status_code=400,
            detail="Username or Email already exists"
        )

    hashed = hash_password(user.password)

    cursor.execute(
        """
        INSERT INTO users
        (
            name,
            username,
            email,
            password,
            role
        )
        VALUES
        (
            %s,
            %s,
            %s,
            %s,
            %s
        )
        """,
        (
            user.name,
            user.username,
            user.email,
            hashed,
            user.role,
        ),
    )

    conn.commit()

    cursor.close()
    conn.close()

    return {
        "message": "Registration Successful"
    }


# =====================================================
# Login
# =====================================================

@app.post("/login")
def login(user: LoginUser):

    print("1. Login request received")

    conn = get_connection()
    print("2. Database connected")

    cursor = conn.cursor(dictionary=True)

    cursor.execute(
        "SELECT * FROM users WHERE username=%s",
        (user.username,),
    )

    print("3. Query executed")

    db_user = cursor.fetchone()
    print("4. User fetched:", db_user)

    cursor.close()
    conn.close()

    print("5. Database closed")

    if not db_user:
        raise HTTPException(status_code=401, detail="Invalid Username or Password")

    print("6. Verifying password")

    if not verify_password(user.password, db_user["password"]):
        raise HTTPException(status_code=401, detail="Invalid Username or Password")

    print("7. Password verified")

    token = create_access_token(
        {
            "sub": db_user["username"],
            "role": db_user["role"],
        }
    )
    
    payload = jwt.decode(
    token,
    SECRET_KEY,
    algorithms=["HS256"]
)

    print("8. Token created")

    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "id": db_user["id"],
            "name": db_user["name"],
            "username": db_user["username"],
            "email": db_user["email"],
            "role": db_user["role"],
        },
    }
    
@app.get("/decode-token")
def decode_token(token: str = Depends(oauth2_scheme)):
    try:
        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM]
        )

        return {
            "username": payload.get("sub"),
            "role": payload.get("role"),
            "expires": payload.get("exp")
        }

    except JWTError:
        raise HTTPException(
            status_code=401,
            detail="Invalid Token"
        )
        
# -----------------------------
# Register API
# -----------------------------

@app.post("/register")
def register(user: RegisterRequest):

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    try:

        # Check username already exists
        cursor.execute(
            "SELECT * FROM users WHERE username=%s",
            (user.username,)
        )

        existing_user = cursor.fetchone()

        if existing_user:
            raise HTTPException(
                status_code=400,
                detail="Username already exists."
            )

        # Check email already exists
        cursor.execute(
            "SELECT * FROM users WHERE email=%s",
            (user.email,)
        )

        existing_email = cursor.fetchone()

        if existing_email:
            raise HTTPException(
                status_code=400,
                detail="Email already exists."
            )

        # Hash password
        hashed_password = bcrypt.hash(user.password)

        # Insert user
        cursor.execute(
            """
            INSERT INTO users
            (
                name,
                username,
                email,
                password,
                role
            )
            VALUES
            (
                %s,
                %s,
                %s,
                %s,
                %s
            )
            """,
            (
                user.name,
                user.username,
                user.email,
                hashed_password,
                "user"
            )
        )

        conn.commit()

        return {
            "message": "Registration Successful."
        }

    finally:
        cursor.close()
        conn.close()
# =====================================================
# Delete Product
# =====================================================

@app.delete("/products/{product_id}")
def delete_product(product_id: int):

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        "SELECT * FROM products WHERE id=%s",
        (product_id,)
    )

    product = cursor.fetchone()

    if not product:
        cursor.close()
        conn.close()

        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    cursor.execute(
        "DELETE FROM products WHERE id=%s",
        (product_id,)
    )

    conn.commit()

    cursor.close()
    conn.close()

    return {
        "message": "Product deleted successfully"
    }
    
    # =====================================================
# Get Single Product
# =====================================================

@app.get("/products/{product_id}")
def get_product(product_id: int):

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute(
        "SELECT * FROM products WHERE id=%s",
        (product_id,)
    )

    product = cursor.fetchone()

    cursor.close()
    conn.close()

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    if product["included"]:
        product["included"] = json.loads(
            product["included"]
        )
    else:
        product["included"] = []

    return product

# =====================================================
# Update Product
# =====================================================

@app.put("/products/{product_id}")
def update_product(product_id: int, product: Product):

    conn = get_connection()
    cursor = conn.cursor()

    sql = """
    UPDATE products
    SET
        name=%s,
        brand=%s,
        color=%s,
        category=%s,
        price=%s,
        status=%s,
        stock=%s,
        description=%s,
        image=%s,

        displaySize=%s,
        displayType=%s,
        rearCamera=%s,
        frontCamera=%s,

        screenSize=%s,
        displayQuality=%s,
        graphics=%s,
        os=%s,

        storage=%s,
        ram=%s,
        processor=%s,
        battery=%s,

        bluetoothVersion=%s,
        driverSize=%s,
        batteryLife=%s,
        earTipSize=%s,
        waterResistance=%s,

        features=%s,
        included=%s,
        warranty=%s,
        freeShipping=%s,
        returnAvailable=%s

    WHERE id=%s
    """

    values = (
        product.name,
        product.brand,
        product.color,
        product.category,
        product.price,
        product.status,
        product.stock,
        product.description,
        product.image,

        product.displaySize,
        product.displayType,
        product.rearCamera,
        product.frontCamera,

        product.screenSize,
        product.displayQuality,
        product.graphics,
        product.os,

        product.storage,
        product.ram,
        product.processor,
        product.battery,

        product.bluetoothVersion,
        product.driverSize,
        product.batteryLife,
        product.earTipSize,
        product.waterResistance,

        json.dumps(product.features),
        json.dumps(product.included),
        
        product.warranty,
        product.freeShipping,
        product.returnAvailable,


        product_id,
    )

    cursor.execute(sql, values)

    conn.commit()

    cursor.close()
    conn.close()

    return {
        "message": "Product updated successfully"
    }
    
    
@app.post("/upload-products")
def upload_products(file: UploadFile = File(...)):

    workbook = load_workbook(file.file)
    sheet = workbook.active

    required_columns = [
        "id",
        "name",
        "brand",
        "color",
        "category",
        "price",
        "status",
        "stock",
        "description",
        "image",
        "displaySize",
        "displayType",
        "rearCamera",
        "frontCamera",
        "screenSize",
        "displayQuality",
        "graphics",
        "os",
        "storage",
        "ram",
        "processor",
        "battery",
        "bluetoothVersion",
        "driverSize",
        "batteryLife",
        "earTipSize",
        "waterResistance",
        "features",
        "included"
        "warranty",
        "freeShipping",
        "returnAvailable"
    ]

    headers = [
    str(cell.value).strip()
    if cell.value is not None
    else ""
    for cell in sheet[1]
]
    print("===================================")
    print("HEADERS FROM EXCEL:")
    print(headers)

    print("EXPECTED COLUMNS:")
    print(required_columns)
    print("===================================")
   
    if headers != required_columns:
        raise HTTPException(
           status_code=400,
           detail={
               "message": "Excel columns do not match database columns.",
               "expected": required_columns,
               "received": headers
        }
    )

    conn = get_connection()
    cursor = conn.cursor()

    inserted = 0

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
        %s,%s,%s,%s,%s,%s,%s,%s,
        %s,%s,%s,%s,%s,%s,%s,%s,%s,
        %s,%s,%s,%s,%s
    )
    """

    for row in sheet.iter_rows(min_row=2, values_only=True):

        print("ROW:")
        print(row)

        # Print empty fields (for debugging)
        for i, value in enumerate(row):
            if value is None:
                print(f"Missing value at column {i}: {required_columns[i]}")

        # Only these fields are mandatory
        required_indexes = [0, 1, 2, 3, 4, 5, 6, 7, 8]

        for index in required_indexes:
            if row[index] is None or str(row[index]).strip() == "":
                raise HTTPException(
                    status_code=400,
                    detail=f"Missing required field: {required_columns[index]}"
            )

        values = list(row)

        values[27] = json.dumps(values[27])
        values[28] = json.dumps(values[28])
        
        # Convert Excel values to boolean
        values[29] = bool(values[29])
        values[30] = bool(values[30])
        values[31] = bool(values[31])

        cursor.execute(sql, tuple(values))

        inserted += 1
    conn.commit()

    cursor.close()
    conn.close()

    return {
        "message": f"{inserted} products uploaded successfully."
    }
    
# -----------------------------
# Place Order API
# -----------------------------

@app.post("/place-order")
def place_order(order: OrderRequest):

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    try:

        total_amount = 0

        # Calculate total and validate stock
        for item in order.items:

            cursor.execute(
                "SELECT price, stock FROM products WHERE id=%s",
                (item.product_id,)
            )

            product = cursor.fetchone()

            if not product:
                raise HTTPException(
                    status_code=404,
                    detail=f"Product ID {item.product_id} not found."
                )

            if product["stock"] < item.quantity:
                raise HTTPException(
                    status_code=400,
                    detail=f"Not enough stock for Product ID {item.product_id}."
                )

            total_amount += float(product["price"]) * item.quantity


        # Insert Order
        cursor.execute(
            """
            INSERT INTO orders
            (
                user_id,
                total_amount,
                payment_method,
                delivery_address,
                status
            )
            VALUES
            (
                %s,
                %s,
                %s,
                %s,
                %s
            )
            """,
            (
                order.user_id,
                total_amount,
                order.payment_method,
                order.delivery_address,
                "Booked"
            )
        )

        order_id = cursor.lastrowid


        # Insert Order Items + Update Stock
        for item in order.items:

            cursor.execute(
                "SELECT price FROM products WHERE id=%s",
                (item.product_id,)
            )

            product = cursor.fetchone()

            cursor.execute(
                """
                INSERT INTO order_items
                (
                    order_id,
                    product_id,
                    quantity,
                    price
                )
                VALUES
                (
                    %s,
                    %s,
                    %s,
                    %s
                )
                """,
                (
                    order_id,
                    item.product_id,
                    item.quantity,
                    product["price"]
                )
            )


            # Reduce Stock
            cursor.execute(
                """
                UPDATE products
                SET stock = stock - %s
                WHERE id = %s
                """,
                (
                    item.quantity,
                    item.product_id
                )
            )


        conn.commit()

        return {
            "message": "Order placed successfully.",
            "order_id": order_id,
            "total_amount": total_amount,
            "status": "Booked"
        }

    except Exception as e:
        conn.rollback()
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )

    finally:
        cursor.close()
        conn.close()
        
@app.get("/orders/{user_id}")
def get_orders(user_id: int):

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""
        SELECT *
        FROM orders
        WHERE user_id=%s
        ORDER BY id DESC
    """, (user_id,))

    orders = cursor.fetchall()

    for order in orders:

        cursor.execute("""
            SELECT
                oi.product_id,
                oi.quantity,
                oi.price,
                p.name,
                p.image
            FROM order_items oi
            JOIN products p
            ON oi.product_id=p.id
            WHERE oi.order_id=%s
        """, (order["id"],))

        order["items"] = cursor.fetchall()

    cursor.close()
    conn.close()

    return orders       

@app.get("/admin/orders")
def get_all_orders():

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""
        SELECT *
        FROM orders
        ORDER BY id DESC
    """)

    orders = cursor.fetchall()

    for order in orders:

        cursor.execute("""
            SELECT
                oi.product_id,
                oi.quantity,
                oi.price,
                p.name,
                p.image
            FROM order_items oi
            JOIN products p
            ON oi.product_id=p.id
            WHERE oi.order_id=%s
        """, (order["id"],))

        order["items"] = cursor.fetchall()

    cursor.close()
    conn.close()

    return orders

@app.put("/admin/orders/{order_id}")
def update_order_status(
    order_id: int,
    data: StatusUpdate
):

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        """
        UPDATE orders
        SET status=%s
        WHERE id=%s
        """,
        (
            data.status,
            order_id
        )
    )

    conn.commit()

    cursor.close()
    conn.close()

    return {
        "message":"Status updated successfully."
    }
    
@app.put("/orders/{order_id}/cancel")
def cancel_order(order_id: int):

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    # Check current order
    cursor.execute(
        "SELECT status FROM orders WHERE id=%s",
        (order_id,)
    )

    order = cursor.fetchone()

    if not order:
        raise HTTPException(
            status_code=404,
            detail="Order not found."
        )

    if order["status"] != "Booked":
        raise HTTPException(
            status_code=400,
            detail="Only booked orders can be cancelled."
        )

    # Get ordered products
    cursor.execute("""
        SELECT product_id, quantity
        FROM order_items
        WHERE order_id=%s
    """, (order_id,))

    items = cursor.fetchall()

    # Restore stock
    for item in items:

        cursor.execute("""
            UPDATE products
            SET stock = stock + %s
            WHERE id=%s
        """, (
            item["quantity"],
            item["product_id"]
        ))

    # Update status
    cursor.execute("""
        UPDATE orders
        SET status='Cancelled'
        WHERE id=%s
    """, (order_id,))

    conn.commit()

    cursor.close()
    conn.close()

    return {
        "message": "Order cancelled successfully."
    }
    
# =====================================================
# Submit Review
# =====================================================

@app.post("/reviews")
def add_review(review: ReviewRequest):

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    try:

        # Check if user has purchased this product
        cursor.execute(
            """
            SELECT oi.product_id
            FROM orders o
            JOIN order_items oi
            ON o.id = oi.order_id
            WHERE o.user_id=%s
            AND oi.product_id=%s
            """,
            (
                review.user_id,
                review.product_id
            )
        )

        purchased = cursor.fetchone()
        cursor.fetchall()   # Consume any remaining rows

        if not purchased:
            raise HTTPException(
                status_code=403,
                detail="You can review only products you have purchased."
            )

        # Check if already reviewed
        cursor.execute(
            """
            SELECT id
            FROM reviews
            WHERE user_id=%s
            AND product_id=%s
            """,
            (
                review.user_id,
                review.product_id
            )
        )

        existing = cursor.fetchone()

        if existing:
            raise HTTPException(
                status_code=400,
                detail="You have already reviewed this product."
            )

        # Insert Review
        cursor.execute(
            """
            INSERT INTO reviews
            (
                product_id,
                user_id,
                username,
                rating,
                review
            )
            VALUES
            (
                %s,
                %s,
                %s,
                %s,
                %s
            )
            """,
            (
                review.product_id,
                review.user_id,
                review.username,
                review.rating,
                review.review
            )
        )

        conn.commit()

        return {
            "message": "Review submitted successfully."
        }

    finally:
        cursor.close()
        conn.close()
        
# =====================================================
# Get Reviews For Product
# =====================================================

@app.get("/products/{product_id}/reviews")
def get_reviews(product_id: int):

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute(
        """
        SELECT
            id,
            username,
            rating,
            review,
            created_at
        FROM reviews
        WHERE product_id=%s
        ORDER BY created_at DESC
        """,
        (product_id,)
    )

    reviews = cursor.fetchall()

    cursor.close()
    conn.close()

    return reviews