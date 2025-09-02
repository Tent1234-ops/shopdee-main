# -----------------------------
# 🔹 Import Python libraries
# -----------------------------
from flask import Flask                 # สำหรับสร้าง web API
from flask import jsonify               # สำหรับข้อมูล JSON
from flask_cors import CORS             # เพื่อเปิด CORS ให้สามารถเรียกจาก front-end ได้
import mysql.connector as mysql         # สำหรับเชื่อมต่อ MySQL
import pandas as pd                     # สำหรับอ่านข้อมูลจาก MySQL
import os                               # สำหรับอ่าน path ไฟล์รูปภาพ
import warnings                         # สำหรับปิด warning จาก python
from model import RecommendationModel   # สำหรับ import ml model

# -----------------------------
# 🔹 Configuration
# -----------------------------
warnings.filterwarnings("ignore") # ปิด warning
app = Flask(__name__) # สร้าง Flask app เพื่อใช้สร้าง API
CORS(app)  # เปิดใช้งาน CORS เพื่อให้ front-end เรียก API ได้

# -----------------------------
# 🔹 Create a MySQL connection
# -----------------------------
def get_db_connection():
    try:
        conn = mysql.connect(
            host="localhost",
            database="recommend",
            user="root",
            password="1234"
        )
        if conn.is_connected():
            return conn
        else:            
            raise Exception("Failed to connect to MySQL")
    except mysql.Error as err:        
        return jsonify({
            "status": False,
            "message": f"MySQL connection error: {err}"            
        }), 500        


# -----------------------------
# 🔹 Recommendation API
# -----------------------------
@app.route('/api/recommend/<int:id>', methods=['GET'])
def recommend(id):    
    conn = get_db_connection() # Establish connection
    try:
        # Load data
        sql = "call recommend_procedure()"
        x = pd.read_sql(sql, conn, index_col=['custID'])

        # Define prediction data and training data
        x_login_user = x[x.index == id] # prediction data        
        x_other_users = x.drop(id)  # training data        

        # Build and train model 
        model = RecommendationModel()
        model.train(x_other_users)

        # Predict (หาลูกค้าคนอื่นที่มีพฤติกรรมคล้ายมากที่สุด)
        index = model.find_similar_user(x_login_user) #user index        
        x_similar = x_other_users.iloc[[index]] #user data        

        # หาชื่อสินค้าที่จะแนะนำ        
        product_names = model.get_product_name(x_login_user, x_similar)

        if len(product_names) == 0:
            return jsonify([]), 200
        else:
            conn = get_db_connection() 

        print(product_names)
        # แสดงรายการสินค้าที่ต้องการแนะนำ
        sql = f'SELECT * FROM product WHERE productName IN ({product_names})'
        products = pd.read_sql(sql, conn)    

        # Return the result
        return jsonify(products.to_dict(orient='records')), 200

    except Exception as e:        
        return jsonify({"status": False,"message": str(e)}), 500  
    finally:
        conn.close() # ปิดการเชื่อมต่อ กับ MySQL


# -----------------------------
# 🔹 Run API server
# -----------------------------
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000, debug=True)
