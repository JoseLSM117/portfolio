import { MapPin } from "lucide-react";
import ContactStyles from "./ContactContent.module.css";
const ContactContainer = ({ children }: { children: React.ReactNode }) => {
  return <div className={ContactStyles.container}>{children}</div>;
};

const Map = ({
  urlLocation,
  height = "450",
  width = "100%",
}: {
  urlLocation: string;
  height?: string;
  width?: string;
}) => {
  return (
    <div className={ContactStyles.mapContainer}>
      <iframe
        src={urlLocation}
        width={width}
        height={height}
        loading="lazy"
        className={ContactStyles.map}
      ></iframe>
    </div>
  );
};
const Header = ({
  title,
  description,
}: {
  title?: string;
  description?: string;
}) => {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-nd text-white">{title}</h3>
      <h4 className="text-xs text-[rgba(240,240,240,0.5)]">{description}</h4>
    </div>
  );
};

const Location = ({
  location,
  delegacion,
}: {
  location: string;
  delegacion: string;
}) => {
  return (
    <div className="flex gap-2 items-center">
      <MapPin className="text-(--primary-color)" />
      <div className="flex flex-col gap-2">
        <p className="text-xs text-white">
          {location} {delegacion}
        </p>
      </div>
    </div>
  );
};

const Availability = ({ availability }: { availability: string }) => {
  return (
    <p className="text-xs text-[rgba(240,240,240,0.5)] my-4">{availability}</p>
  );
};
const ContactContent = Object.assign(ContactContainer, {
  Map,
  Header,
  Location,
  Availability,
});

export { ContactContent };
