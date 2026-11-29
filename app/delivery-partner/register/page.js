"use client";

import React from "react";
import { useRouter } from "next/navigation";
import Form from "../../components/Form";
import { postRequest } from "../../utilities/httphelper";

// vehicle types must match the backend DeliveryPartner model
const fields = [
  { id: "license", label: "Driving Licence Number", type: "text", name: "licenseNumber", placeholder: "e.g. MH1220110012345", required: true },
  {
    id: "vehicleType",
    label: "Vehicle Type",
    type: "select",
    name: "vehicleType",
    required: true,
    options: [
      { label: "Select vehicle type", value: "" },
      { label: "Scooter", value: "Scooter" },
      { label: "Motorcycle", value: "Motorcycle" },
      { label: "Car", value: "Car" },
      { label: "Van", value: "Van" },
    ],
  },
  { id: "vehicleNumber", label: "Vehicle Number", type: "text", name: "vehicleNumber", placeholder: "e.g. MH12AB1234 (optional)", required: false },
  { id: "profileImage", label: "Profile Image URL", type: "url", name: "profileImage", placeholder: "https://... (optional)", required: false },
];

const DPRegister = () => {
  const router = useRouter();

  // the backend only accepts logged-in users with a verified email
  React.useEffect(() => {
    if (!localStorage.getItem("authorization")) {
      router.replace("/login");
    }
  }, [router]);

  const register = async (data, url) => {
    try {
      const res = await postRequest(url, data);
      router.push("/dashboard");
      return res;
    } catch (err) {
      if (err.response?.status === 401) router.replace("/login");
      throw err;
    }
  };

  return (
    <main className="container flex min-h-screen w-full items-center justify-center bg-white px-4 py-8 sm:px-6 lg:px-8">
      <section className="w-full max-w-lg">
        <h1 className="mb-2 text-center text-xl font-semibold text-black">Become a Delivery Partner</h1>
        <p className="mb-6 text-center text-sm text-gray-600">
          Register with your driving licence and vehicle details to start delivering.
        </p>
        <Form inputs={fields} url="/dp/register" atSubmit={register} submitLabel="Register as Delivery Partner" />
      </section>
    </main>
  );
};

export default DPRegister;
