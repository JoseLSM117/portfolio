import CardStyles from "./CardStyles.module.css";
const Card = ({
  children,
  className,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) => {
  return (
    <div id={id} className={`${CardStyles.container} ${className}`}>
      {children}
    </div>
  );
};

const CardImage = ({ src, alt }: { src: string; alt: string }) => {
  return (
    <div className={CardStyles.image}>
      <img
        src={src}
        alt={alt}
        className="h-full 2xl:h-[calc(100%,-200px)] w-full"
      />
      <div className={CardStyles.imgborder} />
    </div>
  );
};

const CardProfilePicture = ({ src, alt }: { src: string; alt: string }) => {
  return (
    <div className={CardStyles.profilePicture}>
      <img src={src} alt={alt} className={CardStyles.profilePictureImage} />
    </div>
  );
};
const CardProfileContent = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={`${CardStyles.profileContent} ${className}`}>
      {children}
    </div>
  );
};

const CardSocialIconsContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <ul className={`${CardStyles.socialIcons} ${className}`}>{children}</ul>
  );
};
const CardSocialIcon = ({
  children,
  href,
}: {
  children: React.ReactNode;
  href: string;
}) => {
  return (
    <li>
      <a href={href} target="_blank" className={CardStyles.socialIconLink}>
        {children}
      </a>
    </li>
  );
};
const CardProfileTitle = ({ name }: { name: string }) => {
  return <h2 className={CardStyles.profileTitle}>{name}</h2>;
};

const CardProfileDescription = ({
  description,
  animated,
}: {
  description: string;
  animated?: boolean;
}) => {
  if (animated) {
    return (
      <div className={CardStyles.profileDescriptionContainer}>
        <span className={CardStyles.profileDescriptionTyping}></span>
      </div>
    );
  }
  return <div className={CardStyles.profileDescription}>{description}</div>;
};

const CardProfileFooter = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={`${CardStyles.cardFooter} ${className}`}>{children}</div>
  );
};

Card.ProfilePicture = CardProfilePicture;

Card.Image = CardImage;

Card.ProfileContent = CardProfileContent;

Card.ProfileTitle = CardProfileTitle;

Card.ProfileDescription = CardProfileDescription;

Card.SocialIconsContainer = CardSocialIconsContainer;

Card.SocialIcon = CardSocialIcon;

Card.Footer = CardProfileFooter;

export { Card };
