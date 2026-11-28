
"use client";

import { useEffect, useState } from "react";

interface Doctor {
  id: string;
  user: {
    fullName: string;
  };
  department: {
    name: string;
    description: string | null;
  };
  licenseNumber: string | null;
  bio: string | null;
  consultationDurationMinutes: number;
}

export default function FindDoctors() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchDoctors() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/doctors", {
          cache: "no-store",
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.message || "Failed to fetch doctors."
          );
        }

        setDoctors(result);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong while fetching doctors."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchDoctors();
  }, []);

  if (loading) {
    return (
      <p className="text-gray-500">
        Loading doctors...
      </p>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">
          Find Doctors
        </h1>

        <p className="mt-1 text-gray-500">
          Browse our doctors and find the right specialist for you.
        </p>
      </div>

      {doctors.length === 0 ? (
        <div className="rounded-lg border border-gray-200 bg-white p-8 text-center">
          <h2 className="font-semibold text-gray-800">
            No doctors available
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            There are currently no active doctors in the system.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doctor) => (
            <div
              key={doctor.id}
              className="space-y-3 rounded-lg border border-gray-200 bg-white p-5"
            >
              <h2 className="text-lg font-semibold">
                Dr. {doctor.user.fullName}
              </h2>

              <p className="text-sm font-medium text-blue-600">
                {doctor.department.name}
              </p>

              <p className="text-sm text-gray-600">
                {doctor.department.description ||
                  "No department description available."}
              </p>

              {doctor.bio && (
                <p className="text-sm text-gray-700">
                  {doctor.bio}
                </p>
              )}

              <div className="border-t border-gray-100 pt-3">
                <p className="text-sm text-gray-500">
                  Consultation duration:{" "}
                  {doctor.consultationDurationMinutes} minutes
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
