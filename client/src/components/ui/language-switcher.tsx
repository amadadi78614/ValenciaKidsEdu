import { Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLanguage } from "@/contexts/language-context";

export default function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" data-testid="language-switcher">
          <Languages className="h-4 w-4 mr-2" />
          {language === "en" ? "EN" : "AF"}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem 
          onClick={() => setLanguage("en")}
          className={language === "en" ? "bg-accent" : ""}
          data-testid="language-en"
        >
          🇬🇧 {t("language.english")}
        </DropdownMenuItem>
        <DropdownMenuItem 
          onClick={() => setLanguage("af")}
          className={language === "af" ? "bg-accent" : ""}
          data-testid="language-af"
        >
          🇿🇦 {t("language.afrikaans")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}