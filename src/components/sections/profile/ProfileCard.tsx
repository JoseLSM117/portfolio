import { ArrowDirectionIcon } from "../../../assets/icons/ArrowDirectionIcon";
import { DownloadCloudIcon } from "../../../assets/icons/DownloadCloudIcon";
import { GithubIcon } from "../../../assets/icons/GithubIcon";
import { LinkdnIcon } from "../../../assets/icons/LinkdnIcon";
import { WhatsappIcon } from "../../../assets/icons/WhatsappIcon";
import { useMediaQuery } from "../../../hooks/useMediaQuery";
import { Button } from "../../ui/button/Button";
import { Card } from "../../ui/card/Card";
import ProfileStyles from "./ProfileCard.module.css";
export const ProfileCard = () => {
  const isMobile = useMediaQuery("(max-width: 1024px)");
  return (
    <div className="relative flex-2 h-full w-full max-h-168.5">
      <Card className={`relative flex-2 custom-shadow flex-col h-full`}>
        <ProfileCardHeader />
        <ProfileCardContent className="pb-10" />
        <ProfileCardSocialIcons className="transform-[translateY(-20px)] pb-10 lg:pb-20" />
        <ProfileCardFooter />
      </Card>
      {!isMobile && <div className={ProfileStyles.overlay}></div>}
    </div>
  );
};

const ProfileCardHeader = () => {
  return (
    <div>
      <Card.Image
        src="https://ryancv.bslthemes.com/developer/wp-content/uploads/sites/3/2022/07/dev-bg-3-1200x812.jpg"
        alt="Sample Image"
      />
      <Card.ProfilePicture src="/img_perfil.png" alt="Profile Picture" />
    </div>
  );
};

const ProfileCardContent = ({ className = "" }: { className?: string }) => {
  return (
    <Card.ProfileContent className={className}>
      <Card.ProfileTitle name="José Luis" />
      <Card.ProfileDescription
        description="Full Stack Developer"
        animated={true}
      />
    </Card.ProfileContent>
  );
};
const ProfileCardSocialIcons = ({ className = "" }: { className?: string }) => {
  return (
    <Card.SocialIconsContainer className={className}>
      <Card.SocialIcon href="https://www.linkedin.com/in/jos%C3%A9-luis-s%C3%A1nchez-mendoza-58a725328/">
        <LinkdnIcon />
      </Card.SocialIcon>
      <Card.SocialIcon href="https://github.com/JoseLSM117">
        <GithubIcon />
      </Card.SocialIcon>
      <Card.SocialIcon href="https://wa.me/525569382066">
        <WhatsappIcon />
      </Card.SocialIcon>
    </Card.SocialIconsContainer>
  );
};

const ProfileCardFooter = () => {
  return (
    <Card.Footer className="flex min-h-17.5">
      <Button
        animate="up"
        href="/files/CV_Jose_Luis.pdf"
        file={true}
        className="relative"
      >
        <div className="absolute top-0 left-0 w-full bg-[rgba(230,230,230,0.1)] h-px"></div>
        <div className="flex gap-2 items-center">
          <p>Download CV</p>
          <DownloadCloudIcon />
        </div>
        <div className="absolute top-0 right-0 h-[70%] bg-linear-to-b from-[rgba(230,230,230,0.1)] to-[#222222] w-px"></div>
      </Button>
      <Button
        animate="up"
        href="mailto:joseluis.sm.117@gmail.com"
        className="relative"
      >
        <div className="absolute top-0 left-0 w-[70%] bg-linear-to-r from-[rgba(230,230,230,0.1)] to-[#222222] h-px"></div>
        <div className="flex gap-2 items-center">
          <p>Contact Me</p>
          <ArrowDirectionIcon />
        </div>
      </Button>
    </Card.Footer>
  );
};
