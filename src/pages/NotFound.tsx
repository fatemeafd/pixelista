import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./NotFound.css";

type NotFoundProps = {
  title?: string;
  text?: string;
  backTo?: string;
  backLabel?: string;
  secondaryTo?: string;
  secondaryLabel?: string;
};

function NotFound({
 title,
text,
backTo,
backLabel,
secondaryTo,
secondaryLabel,
}: NotFoundProps) {
  const { t } = useTranslation();
  return (
    <main className="not-found">
      <p className="not-found__code">۴۰۴</p>
       <h1>{title ?? t("notFound.title")}</h1>
         <p className="not-found__text">
          {text ?? t("notFound.text")}
         </p>
      <div className="not-found__actions">
        <Link
          className="not-found__btn not-found__btn--primary"
          to={backTo ?? "/"}
>
           {backLabel ?? t("notFound.backToHome")}
        </Link>
        <Link
           className="not-found__btn not-found__btn--ghost"
           to={secondaryTo ?? "/team"}
             >
            {secondaryLabel ?? t("notFound.team")}
        </Link>
      </div>
    </main>
  );
}

export default NotFound;
