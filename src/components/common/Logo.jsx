import { Link } from "@/components/common/NextRouter";
import resolveImageSource from "@/components/common/resolveImageSource";
import logo from "../../assets/toyota logo.png";

const LOGO_HEIGHT = {
  header: 52,
  footer: 56,
};

export default function Logo({
  variant = "header",
  linked = true,
  className = "",
  onClick,
}) {
  const content = (
    <img
      src={resolveImageSource(logo)}
      alt="Toyota Chemical Industries"
      style={{ height: LOGO_HEIGHT[variant] }}
      className="block h-auto w-auto max-h-[52px] max-w-[230px] object-contain object-left"
    />
  );

  const classes =
    `flex items-center gap-3 ${className}`.trim();

  if (!linked) {
    return <div className={classes}>{content}</div>;
  }

  return (
    <Link
      to="/"
      onClick={onClick}
      className={classes}
    >
      {content}
    </Link>
  );
}