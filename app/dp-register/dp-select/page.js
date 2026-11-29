import OptionPage from "../../components/OptionPage";

const options = [
  {
    title: "Deliver as an individual",
    description: "Use your own vehicle and driving licence. You need a WeaDrop account with a verified email.",
    image: "/dp/individual.svg",
    fields: [
      { label: "You need", value: "Driving licence, vehicle details" },
      { label: "Vehicles", value: "Scooter, Motorcycle, Car, Van" },
    ],
    link: { label: "Continue as an individual", href: "/dp-register/dp-select/individual-dp" },
  },
  {
    title: "Register a delivery company",
    description: "Run a fleet of riders? Register your company as a Delivery Partner organization.",
    image: "/dp/organization.svg",
    fields: [
      { label: "You need", value: "Company details, GST number" },
      { label: "Organization type", value: "Delivery Partner" },
    ],
    link: { label: "Register an organization", href: "/organization/register" },
  },
];

const DPSelect = () => {
  return (
    <OptionPage
      title="Become a delivery partner"
      subtitle="Choose how you want to deliver with WeaDrop."
      options={options}
    />
  );
};

export default DPSelect;
