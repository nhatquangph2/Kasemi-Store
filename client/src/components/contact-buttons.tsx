import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";
import { useSettings } from "@/components/settings-provider";

interface ContactButtonsProps {
  className?: string;
  showLabels?: boolean;
}

export function ContactButtons({ className = "", showLabels = true }: ContactButtonsProps) {
  const { zaloLink, telegramLink } = useSettings();

  if (!zaloLink && !telegramLink) return null;

  return (
    <div className={`flex flex-col sm:flex-row gap-3 ${className}`}>
      {zaloLink && (
        <a href={zaloLink} target="_blank" rel="noopener noreferrer" className="flex-1">
          <Button 
            variant="outline" 
            className="w-full border-blue-200 hover:bg-blue-50 hover:text-blue-600 text-blue-500 rounded-full"
          >
            <span className="bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px] font-bold mr-2">Z</span>
            {showLabels ? "Chat qua Zalo" : "Zalo"}
          </Button>
        </a>
      )}
      
      {telegramLink && (
        <a href={telegramLink} target="_blank" rel="noopener noreferrer" className="flex-1">
          <Button 
            variant="outline" 
            className="w-full border-sky-200 hover:bg-sky-50 hover:text-sky-600 text-sky-500 rounded-full"
          >
            <Send className="w-4 h-4 mr-2" />
            {showLabels ? "Chat qua Telegram" : "Telegram"}
          </Button>
        </a>
      )}
    </div>
  );
}
