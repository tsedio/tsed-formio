import { Icon } from "../../../atoms/icon/Icon.js";
import { useI18n } from "../../../hooks/useI18n.js";
import { FormOptions } from "../../../interfaces/FormOptions.js";
import type { Card } from "../../../molecules/card/Card.js";
import { getComponent } from "../../../registries/components.js";

export interface FormExportProps {
  i18n?: FormOptions["i18n"];
  onClick?: (action: "export:form" | "export:submissions", format: "json" | "csv") => void;
}

export function FormExport({ onClick, ...props }: FormExportProps) {
  const FCard = getComponent<typeof Card>("Card");
  const { t } = useI18n(props?.i18n);

  return (
    <div>
      <div className={"flex form-export"}>
        <div className={"sm:w-1/2"}>
          <FCard
            label={
              (
                <span className={"flex items-center"}>
                  <Icon name={"detail"} className={"formio-icon-label text-formio-secondary"} /> {t(`Export schema`)}
                </span>
              ) as any
            }
          >
            <p className={"form-export-description"}>{t("Export the formIO schema:")}</p>
            <div className={"flex items-center justify-center"}>
              <button className={"btn btn-primary"} onClick={() => onClick?.("export:form", "json")}>
                <Icon name={"code"} className={"formio-icon-label"} /> {t(`Json`)}
              </button>
            </div>
          </FCard>
        </div>
        <div className={"sm:w-1/2"}>
          <FCard
            label={
              (
                <span className={"flex items-center"}>
                  <Icon name={"data"} className={"formio-icon-label text-formio-secondary"} /> {t(`Export submissions`)}
                </span>
              ) as any
            }
          >
            <p className={"form-export-description"}>{t("Export all submission as JSON or CSV:")}</p>
            <div className={"flex items-center justify-center"}>
              <button className={"btn btn-primary form-export-button"} onClick={() => onClick?.("export:submissions", "json")}>
                <Icon name={"code"} className={"formio-icon-label"} /> {t(`Json`)}
              </button>
              <button className={"btn btn-primary"} onClick={() => onClick?.("export:submissions", "csv")}>
                <Icon name={"spreadsheet"} className={"formio-icon-label"} /> {t(`Csv`)}
              </button>
            </div>
          </FCard>
        </div>
      </div>
    </div>
  );
}
