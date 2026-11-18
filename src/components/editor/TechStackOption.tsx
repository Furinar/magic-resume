import { useTranslations } from "@/i18n/compat/client";
import { useResumeStore } from "@/store/useResumeStore";

interface TechStackOptionProps {
  checked?: boolean;
  onChange: (checked: boolean) => void;
}

export default function TechStackOption({ checked, onChange }: TechStackOptionProps) {
  const templateId = useResumeStore((state) => state.activeResume?.templateId);
  const t = useTranslations("field");
  if (templateId !== "left-right") return null;

  return (
    <label className="mt-2 inline-flex items-center gap-2 text-xs text-muted-foreground">
      <input type="checkbox" checked={checked === true}
        onChange={(event) => onChange(event.target.checked)} />
      {t("asTechStack")}
    </label>
  );
}
