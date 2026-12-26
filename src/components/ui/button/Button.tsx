import ButtonStyles from "./ButtonStyle.module.css";
type AnimateType = "up" | "right";
export const Button = ({
  href,
  children,
  className,
  animate,
  file = false,
  target = "_self",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  animate: AnimateType;
  file?: boolean;
  target?: string;
}) => {
  return (
    <div
      className={`
        ${ButtonStyles.buttonContainer}
        ${className} 
        ${animate == "up" ? ButtonStyles.animateUp : ""}
        ${animate == "right" ? ButtonStyles.animateRight : ""}`}
    >
      <a href={href} download={file} target={target}>
        {children}
      </a>
    </div>
  );
};
