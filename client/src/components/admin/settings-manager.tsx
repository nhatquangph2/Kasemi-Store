import { useState, useEffect } from "react";
import { useContactSettings, useUpdateContactSettings } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { MessageCircle, Send } from "lucide-react";

export function SettingsManager() {
  const { data: settings, isLoading } = useContactSettings();
  const updateSettings = useUpdateContactSettings();
  
  const [formData, setFormData] = useState({
    zaloLink: "",
    telegramLink: "",
    bankBin: "",
    bankAccount: "",
    bankName: ""
  });

  useEffect(() => {
    if (settings) {
      setFormData({
        zaloLink: settings.zaloLink || "",
        telegramLink: settings.telegramLink || "",
        bankBin: settings.bankBin || "",
        bankAccount: settings.bankAccount || "",
        bankName: settings.bankName || ""
      });
    }
  }, [settings]);
  
  const { toast } = useToast();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings.mutate(formData, {
      onSuccess: () => {
        toast({
          title: "Settings Saved",
          description: "Contact information has been updated successfully.",
        });
      },
      onError: () => {
        toast({
          title: "Error",
          description: "Failed to update settings.",
          variant: "destructive"
        });
      }
    });
  };

  if (isLoading) return <div>Loading settings...</div>;

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-2xl">
      <div>
        <h2 className="font-heading text-3xl font-bold">Contact Settings</h2>
        <p className="text-muted-foreground">Manage your direct contact channels for customers.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Chat Integration</CardTitle>
          <CardDescription>
            Enter your direct links for Zalo and Telegram. These will appear as contact buttons on product pages and checkout.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="zalo" className="flex items-center gap-2">
                <div className="bg-blue-500 text-white p-1 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">Z</div>
                Zalo Link / Phone
              </Label>
              <Input 
                id="zalo" 
                placeholder="https://zalo.me/0901234567" 
                value={formData.zaloLink}
                onChange={(e) => setFormData({...formData, zaloLink: e.target.value})}
              />
              <p className="text-xs text-muted-foreground">Example: https://zalo.me/your-phone-number</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="telegram" className="flex items-center gap-2">
                <Send className="w-4 h-4 text-sky-500" />
                Telegram Link / Username
              </Label>
              <Input 
                id="telegram" 
                placeholder="https://t.me/yourusername" 
                value={formData.telegramLink}
                onChange={(e) => setFormData({...formData, telegramLink: e.target.value})}
              />
              <p className="text-xs text-muted-foreground">Example: https://t.me/yourusername</p>
            </div>

            <div className="pt-4">
              <Button type="submit" disabled={updateSettings.isPending}>
                {updateSettings.isPending ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Thông tin Ngân hàng (VietQR)</CardTitle>
          <CardDescription>
            Cấu hình thông tin tài khoản ngân hàng để hiển thị mã QR thanh toán tự động cho khách hàng.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="bankBin">Mã Ngân hàng (Bank BIN)</Label>
              <Input
                id="bankBin"
                placeholder="970415 (VietinBank), 970422 (MB Bank), ..."
                value={formData.bankBin}
                onChange={(e) => setFormData({...formData, bankBin: e.target.value})}
              />
              <p className="text-xs text-muted-foreground">Ví dụ: 970415 cho VietinBank, 970422 cho MBBank</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="bankAccount">Số tài khoản</Label>
              <Input
                id="bankAccount"
                placeholder="0123456789"
                value={formData.bankAccount}
                onChange={(e) => setFormData({...formData, bankAccount: e.target.value})}
              />
              <p className="text-xs text-muted-foreground">Nhập số tài khoản ngân hàng của bạn</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="bankName">Tên chủ tài khoản</Label>
              <Input
                id="bankName"
                placeholder="NGUYEN VAN A"
                value={formData.bankName}
                onChange={(e) => setFormData({...formData, bankName: e.target.value})}
              />
              <p className="text-xs text-muted-foreground">Tên chủ tài khoản (viết hoa, không dấu)</p>
            </div>

            <div className="pt-4">
              <Button type="submit" disabled={updateSettings.isPending}>
                {updateSettings.isPending ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <div className="bg-secondary/30 p-4 rounded-xl text-sm text-muted-foreground">
        <p><strong>Note:</strong> Changes will be immediately reflected on the storefront. Make sure your links are publicly accessible so customers can reach you.</p>
      </div>
    </div>
  );
}
