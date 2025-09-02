'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';

interface CustomerProfile {
  custID: number;
  username: string;
  firstName: string;
  lastName: string;
  address?: string;
  mobilePhone?: string;
  gender?: string;
  email?: string;
  imageFile?: string;
  birthdate?: string;
  status?: boolean;
  message?: string;
}

export default function ProfilePage() {
  const { id } = useParams();
  const [profile, setProfile] = useState<CustomerProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProfile() {
      setLoading(true);
      setError(null);

      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'}/api/profile/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();
        if (!data.status) {
          setError(data.message || 'Failed to fetch profile');
        } else {
          setProfile(data);
        }
      } catch (err) {
        setError('Network error');
      } finally {
        setLoading(false);
      }
    }
    if (id) fetchProfile();
  }, [id]);

  if (loading) return <div className="flex items-center justify-center min-h-screen text-lg font-semibold text-blue-500">Loading...</div>;
  if (error) return <div className="flex items-center justify-center min-h-screen text-lg font-semibold text-red-500">{error}</div>;
  if (!profile) return <div className="flex items-center justify-center min-h-screen text-lg font-semibold text-gray-500">No profile found.</div>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="max-w-xl w-full mx-auto p-6 bg-white rounded-xl shadow-lg border border-gray-200">
        <h2 className="text-3xl font-bold mb-6 text-center text-blue-700">User Profile</h2>
        <div className="flex flex-col md:flex-row items-center mb-6 text-center md:text-left">
          {profile.imageFile ? (
            <img
              src={`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'}/api/customer/image/${profile.imageFile}`}
              alt="Profile"
              className="w-32 h-32 rounded-full object-cover border-4 border-blue-400 shadow-md mb-4 md:mb-0 md:mr-6"
            />
          ) : (
            <div className="w-32 h-32 rounded-full bg-blue-100 flex items-center justify-center mb-4 md:mb-0 md:mr-6 border-4 border-blue-400 shadow-md">
              <span className="text-blue-500 font-medium">No Image</span>
            </div>
          )}
          <div className="flex flex-col items-center md:items-start">
            <div className="font-extrabold text-2xl text-gray-800">{profile.firstName} {profile.lastName}</div>
            <div className="text-lg text-gray-500 mt-1">@{profile.username}</div>
          </div>
        </div>
        <div className="border-t border-gray-200 pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-6">
            <div className="flex flex-col">
              <span className="font-semibold text-gray-600 mb-1">Email</span>
              <span className="text-gray-800">{profile.email || '-'}</span>
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-gray-600 mb-1">Mobile</span>
              <span className="text-gray-800">{profile.mobilePhone || '-'}</span>
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-gray-600 mb-1">Gender</span>
              <span className="text-gray-800">{profile.gender || '-'}</span>
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-gray-600 mb-1">Birthdate</span>
              <span className="text-gray-800">{profile.birthdate || '-'}</span>
            </div>
            <div className="flex flex-col md:col-span-2">
              <span className="font-semibold text-gray-600 mb-1">Address</span>
              <span className="text-gray-800">{profile.address || '-'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}