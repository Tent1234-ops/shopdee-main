// 1. Importing Dependencies
"use client"; // ต้องใช้เพราะใช้ useState และ window, localStorage
import { useState, FormEvent } from "react";
import axios from "axios";

// 2. Creating and Exporting a Component
export default function Login() {
  // 2.1 Defining Variables, States, and Handlers

  // สร้างตัวแปร state สำหรับเก็บ username และ password
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  // สร้างฟังก์ชันสำหรับจัดการการ submit form ไปยัง API
  // โดยใช้ async/await เพื่อจัดการกับการเรียก API แบบ asynchronous
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // ป้องกัน reload หน้า

    try {
      // ใช้ axios เพื่อส่ง POST request ไปยัง API
      const response = await axios.post("http://localhost:4000/api/login", {
        username,
        password
      });

      const result = response.data; // รับข้อมูลจาก API
      alert(result.message); // แสดงข้อความจาก API

      // ถ้าเข้าสู่ระบบสำเร็จ จะเก็บ token และ redirect ไปหน้าแรก
      if (result.status === true) {
        localStorage.setItem("token", result.token);
        window.location.href = "/";
      }
    } catch (err) {
      console.error("Login error:", err); // แสดงข้อผิดพลาดใน console
      alert("Login failed."); // แสดงข้อความเมื่อเข้าสู่ระบบไม่สำเร็จ
    }
  };

  // 2.2 Returning UI Output
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="max-w-md w-full mx-auto p-8 bg-white rounded-xl shadow-lg border border-gray-200"
      >
        <h2 className="text-3xl font-bold mb-6 text-center text-indigo-700">เข้าสู่ระบบ</h2>

        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-2">ชื่อผู้ใช้</label>
          <input
            type="text"
            placeholder="กรอกชื่อผู้ใช้"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 font-semibold mb-2">รหัสผ่าน</label>
          <input
            type="password"
            placeholder="กรอกรหัสผ่าน"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white p-3 rounded-lg font-semibold hover:bg-indigo-700 transition duration-300 ease-in-out"
        >
          เข้าสู่ระบบ
        </button>
      </form>
    </div>
  );
}