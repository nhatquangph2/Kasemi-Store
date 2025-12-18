import { useState, useEffect } from "react";
import { useContactSettings, useUpdateContactSettings } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { MessageCircle, Send, CreditCard, Building2, User, LayoutTemplate, Megaphone, Image as ImageIcon } from "lucide-react";
import { Switch } from "@/components/ui/switch";

export function SettingsManager() {
  const { data: settings, isLoading } = useContactSettings();
  const updateSettings = useUpdateContactSettings();

  const [formData, setFormData] = useState({
    storeName: "Kasemi Store",
    bannerUrl: "",
    bannerTitle: "",
    bannerDescription: "",
    announcementText: "",
    announcementActive: true,
    zaloLink: "",
    telegramLink: "",
    bankBin: "",
    bankAccount: "",
    bankName: ""
  });

  useEffect(() => {
    if (settings) {
      setFormData({
        storeName: settings.storeName || "Kasemi Store",
        bannerUrl: settings.bannerUrl || "",
        bannerTitle: settings.bannerTitle || "",
        bannerDescription: settings.bannerDescription || "",
        announcementText: settings.announcementText || "",
        announcementActive: settings.announcementActive ?? true,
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
      onSuccess: () => toast({ title: "Đã lưu cài đặt", description: "Cập nhật thành công!" }),
      onError: () => toast({ title: "Lỗi", description: "Không thể lưu cài đặt.", variant: "destructive" })
    });
  };

  if (isLoading) return <div>Đang tải cài đặt...</div>;

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-4xl pb-20">
      <div>
        <h2 className="font-heading text-3xl font-bold">Cấu hình Cửa hàng</h2>
        <p className="text-muted-foreground">Quản lý giao diện, thanh toán và liên hệ.</p>
      </div>

      <form onSubmit={handleSave} className="space-y-8">

        {/* PHẦN 1: GIAO DIỆN & BANNER (THEME ENGINE) */}
        <Card className="border-primary/20 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <LayoutTemplate className="w-5 h-5" />
              Giao diện & Concept
            </CardTitle>
            <CardDescription>Đổi banner và thông báo để phù hợp với sự kiện (Tết, Giáng Sinh...).</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <Label htmlFor="bannerUrl" className="flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-muted-foreground" /> Link Ảnh Banner Chính
              </Label>
              <Input
                id="bannerUrl"
                placeholder="https://example.com/banner-tet.jpg"
                value={formData.bannerUrl}
                onChange={(e) => setFormData({...formData, bannerUrl: e.target.value})}
              />
              <p className="text-xs text-muted-foreground">Dán link ảnh vào đây. Bạn có thể up ảnh lên Imgur hoặc Drive rồi lấy link.</p>

              {/* Preview Banner */}
              {formData.bannerUrl && (
                <div className="mt-2 rounded-lg overflow-hidden border aspect-[21/9] bg-gray-100 relative">
                  <img src={formData.bannerUrl} alt="Banner Preview" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center flex-col text-white p-4 text-center">
                    <h3 className="font-heading text-2xl font-bold">{formData.bannerTitle || "Tiêu đề Demo"}</h3>
                    <p>{formData.bannerDescription || "Mô tả ngắn của chiến dịch"}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Tiêu đề trên Banner</Label>
                <Input
                  value={formData.bannerTitle}
                  onChange={(e) => setFormData({...formData, bannerTitle: e.target.value})}
                  placeholder="VD: MỪNG XUÂN 2025"
                />
              </div>
              <div className="space-y-2">
                <Label>Mô tả ngắn</Label>
                <Input
                  value={formData.bannerDescription}
                  onChange={(e) => setFormData({...formData, bannerDescription: e.target.value})}
                  placeholder="VD: Giảm giá 50% toàn bộ quà tặng"
                />
              </div>
            </div>

            <div className="bg-secondary/20 p-4 rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="announcement" className="flex items-center gap-2 font-medium">
                  <Megaphone className="w-4 h-4 text-orange-500" /> Thanh Thông Báo (Chạy đầu trang)
                </Label>
                <Switch
                  checked={formData.announcementActive}
                  onCheckedChange={(checked) => setFormData({...formData, announcementActive: checked})}
                />
              </div>
              <Input
                id="announcement"
                value={formData.announcementText}
                onChange={(e) => setFormData({...formData, announcementText: e.target.value})}
                placeholder="VD: Freeship cho đơn từ 200k nhân dịp 8/3!"
              />
            </div>
          </CardContent>
        </Card>

        {/* PHẦN 2: THANH TOÁN (VIETQR) */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="w-5 h-5" /> Tài khoản Nhận tiền
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Mã Ngân hàng (BIN)</Label>
                <Input
                  value={formData.bankBin}
                  onChange={(e) => setFormData({...formData, bankBin: e.target.value})}
                  placeholder="VD: MB"
                />
              </div>
              <div className="space-y-2">
                <Label>Số Tài Khoản</Label>
                <Input
                  value={formData.bankAccount}
                  onChange={(e) => setFormData({...formData, bankAccount: e.target.value})}
                  placeholder="0901234567"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Tên Chủ Tài Khoản</Label>
              <Input
                value={formData.bankName}
                onChange={(e) => setFormData({...formData, bankName: e.target.value.toUpperCase()})}
                placeholder="NGUYEN VAN A"
              />
            </div>
          </CardContent>
        </Card>

        {/* PHẦN 3: LIÊN HỆ */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5" /> Liên hệ
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Zalo Link</Label>
                <Input
                  value={formData.zaloLink}
                  onChange={(e) => setFormData({...formData, zaloLink: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Telegram Link</Label>
                <Input
                  value={formData.telegramLink}
                  onChange={(e) => setFormData({...formData, telegramLink: e.target.value})}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end sticky bottom-4 bg-background/80 backdrop-blur-sm p-4 border-t rounded-t-xl shadow-lg z-50">
          <Button type="submit" size="lg" className="rounded-full px-8 shadow-xl" disabled={updateSettings.isPending}>
            {updateSettings.isPending ? "Đang lưu..." : "Lưu Thay Đổi"}
          </Button>
        </div>
      </form>
    </div>
  );
}
