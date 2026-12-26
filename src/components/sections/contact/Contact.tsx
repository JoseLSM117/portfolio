import { SquareArrowUpRightExit } from "lucide-react";
import { SectionContainer } from "../../../layouts/sectionContainer/SectionContainer";
import { Button } from "../../ui/button/Button";
import { ContactContent } from "../../ui/section/contactContent/ContactContent";
import { SectionHeader } from "../../ui/section/sectionHeader/SectionHeader";
export const Contact = ({
  className = "",
  id = "",
}: {
  className?: string;
  id?: string;
}) => {
  return (
    <SectionContainer id={id} className={`${className} overflow-scroll!`}>
      <SectionHeader>
        <SectionHeader.title title="Contact" />
      </SectionHeader>
      <SectionContainer>
        <ContactContent>
          <ContactContent.Header
            title="Let's connect."
            description="Have an interesting project or opportunity? I'd love to hear from you."
          ></ContactContent.Header>
          <ContactContent.Map
            height="300"
            urlLocation="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60239.11810236723!2d-99.19361395065222!3d19.328197923619953!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85ce002e11342fc3%3A0x9a2667d831d4e080!2sCoyoac%C3%A1n%2C%20Mexico%20City%2C%20CDMX!5e0!3m2!1sen!2smx!4v1798311090892!5m2!1sen!2smx"
          />
          <ContactContent.Location
            delegacion="Coyoacán"
            location="Mexico City,"
          />
          <ContactContent.Availability availability="Available for remote opportunities and collaboration." />
          <div className="flex flex-col gap-2 my-4">
            <p className="text-sm text-[rgba(240,240,240,0.5)]">Email</p>
            <Button
              href="mailto:joseluis.sm.117@gmail.com"
              animate="up"
              className="justify-start"
            >
              <div className="flex gap-2 ">
                <p className="text-xs">joseluis.sm.117@gmail.com</p>
                <SquareArrowUpRightExit size={15} />
              </div>
            </Button>
          </div>
        </ContactContent>
      </SectionContainer>
    </SectionContainer>
  );
};
