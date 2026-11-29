import OptionPage from "../../../components/OptionPage";

const options = [
  {
    title: "Deliver on your own",
    description: "Work for yourself with your own vehicle. Pick up orders whenever you're available.",
    image: "/dp/individual.svg",
    fields: [
      { label: "You need", value: "Driving licence, vehicle details" },
      { label: "Vehicles", value: "Scooter, Motorcycle, Car, Van" },
    ],
    link: { label: "Register on your own", href: "/delivery-partner/register" },
  },
  {
    title: "Join a delivery company",
    description: "Already ride for a delivery company on WeaDrop? Join it and take orders through the company.",
    image: "/dp/join.svg",
    fields: [
      { label: "You need", value: "Driving licence, company name" },
      { label: "Company", value: "Must be registered on WeaDrop" },
    ],
    link: { label: "Join a company", href: "/dp-register/dp-select/individual-dp/join-organization" },
  },
];

const IndividualDPSelect = () => {
  return (
    <OptionPage
      title="Deliver as an individual"
      subtitle="Choose whether you deliver on your own or with a company."
      options={options}
      back={{ label: "Back to delivery partner options", href: "/dp-register/dp-select" }}
    />
  );
};

export default IndividualDPSelect;
