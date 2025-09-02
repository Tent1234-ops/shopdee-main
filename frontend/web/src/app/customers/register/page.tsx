// 1. Importing Dependencies
"use client"; // ต้องใช้เพราะใช้ useState และ window, localStorage
import { useState, FormEvent } from "react";
import axios from "axios";

// 2. Creating and Exporting a Component
export default function Register() {
  // 2.1 Defining Variables, States, and Handlers

  // สร้างตัวแปร state สำหรับเก็บ username, password, firstName และ lastName
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [firstName, setFirstName] = useState<string>("");
  const [lastName, setLastName] = useState<string>("");

  // สร้างฟังก์ชันสำหรับจัดการการ submit form ไปยัง API
  // โดยใช้ async/await เพื่อจัดการกับการเรียก API แบบ asynchronous
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // ป้องกัน reload หน้า

    try {
      // ใช้ axios เพื่อส่ง POST request ไปยัง API
      const response = await axios.post("http://localhost:4000/api/register", {
        username,
        password,
        firstName,
        lastName,
      });

      const result = response.data; // รับข้อมูลจาก API
      alert(result.message); // แสดงข้อความจาก API

      // ถ้าสมัครสมาชิกสำเร็จจะ redirect ไปหน้าแรก
      if (result.status === true) {
        window.location.href = "/";
      }
    } catch (err) {
      console.error("Registration error:", err); // แสดงข้อผิดพลาดใน console
      alert("Registration failed."); // แสดงข้อความเมื่อสมัครสมาชิกไม่สำเร็จ
    }
  };

  // 2.2 Returning UI Output
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-lg space-y-6"
      >
        <h1 className="text-3xl font-bold text-center text-gray-800">
          สมัครสมาชิก
        </h1>

        <p className="text-center text-gray-500 mb-6">
          กรุณากรอกข้อมูลเพื่อสร้างบัญชีผู้ใช้ใหม่
        </p>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">ชื่อผู้ใช้</label>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">รหัสผ่าน</label>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">ชื่อจริง</label>
            <input
              type="text"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">นามสกุล</label>
            <input
              type="text"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300 ease-in-out transform hover:scale-105"
        >
          สมัครสมาชิก
        </button>
      </form>
    </div>
  );
}

