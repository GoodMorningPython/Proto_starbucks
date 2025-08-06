import { useState } from "react";
import { Facebook, Dribbble, Apple, Twitch } from "lucide-react";

const socialMap = {
  Facebook: {
    color: "blue",
    icon: Facebook,
  },
  Twitch: {
    color: "purple",
    icon: Twitch,
  },
  Dribble: {
    color: "pink",
    icon: Dribbble,
  },
  Apple: {
    color: "red",
    icon: Apple,
  },
};

const SocialLogin = (props) => {
  const [hover, setHover] = useState(false);
  const [pressed, setPressed] = useState(false);
  const social = socialMap[props.name];

  if (!social) return <div>Unknown social platform</div>;

  const Icon = social.icon;

  const divStyle = {
    color: "white",
    fontSize: "20px",
    fontWeight: "700",
    cursor: "pointer",
    width: "fit-content",
    padding: "14px 16px",
    backgroundColor: social.color,
    borderRadius: "5px",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    margin: "10px",
    border: "0px solid black",
    boxShadow:
      "rgba(50, 50, 93, 0.25) 0px 13px 27px -5px, rgba(0, 0, 0, 0.3) 0px 8px 16px -8px",
    transform: pressed ? "scale(0.95)" : hover ? "scale(1.05)" : "scale(1)",
    opacity: hover ? 0.9 : 1,
    transition: "all 0.2s ease-in-out",
  };

  const iconStyle = {
    transition: "transform 0.3s ease-in-out",
    transform: hover ? "rotate(10deg)" : "rotate(0deg)",
  };

  const text = `Login via ${props.name}`;

  return (
    <button
      style={divStyle}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => {
        setHover(false);
        setPressed(false);
      }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
    >
      <Icon size={24} color="white" style={iconStyle} />
      <span>{text}</span>
    </button>
  );
};

export default SocialLogin;
