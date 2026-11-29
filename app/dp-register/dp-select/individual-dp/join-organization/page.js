"use client";

import Link from "next/link";
import Form from "../../../../components/Form";

// vehicle types must match the backend DeliveryPartner model
const fields = [
  { id: "organization", label: "Delivery Company Name", type: "text", name: "organizationName", placeholder: "Company registered on WeaDrop", required: true },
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
];

// UI only for now: replace this with the API call when the backend is ready
const joinOrganization = async () => {
  throw new Error("Joining a company isn't available yet.");
};

const JoinOrganization = () => {
  return (
    <main className="container flex min-h-screen w-full items-center justify-center bg-white px-4 py-8 sm:px-6 lg:px-8">
      <section className="w-full max-w-lg">
        <h1 className="mb-2 text-center text-xl font-semibold text-black">Join a delivery company</h1>
        <p className="mb-6 text-center text-sm text-gray-600">
          Enter the company you ride for and your vehicle details. The company will confirm you before you can take orders.
        </p>
        <Form inputs={fields} url="" atSubmit={joinOrganization} submitLabel="Send join request" />
        <p className="mt-6 text-center">
          <Link
            href="/dp-register/dp-select/individual-dp"
            className="text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline"
          >
            ← Back to options
          </Link>
        </p>
      </section>
    </main>
  );
};

export default JoinOrganization;
