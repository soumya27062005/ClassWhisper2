import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { HeroButton } from "@/components/ui/button-variants";
import { useToast } from "@/hooks/use-toast";

interface PostAnnouncementDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  classes: any[];
  onAnnouncementPosted: (announcement: any) => void;
}

export const PostAnnouncementDialog = ({ open, onOpenChange, classes, onAnnouncementPosted }: PostAnnouncementDialogProps) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    classId: "",
    pinned: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newAnnouncement = {
      id: `announcement-${Date.now()}`,
      createdAt: new Date(),
      ...formData,
    };

    onAnnouncementPosted(newAnnouncement);
    
    toast({
      title: "Announcement posted!",
      description: `${formData.title} has been posted to the class.`,
    });

    setFormData({ title: "", content: "", classId: "", pinned: false });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Post Announcement</DialogTitle>
          <DialogDescription>
            Share important updates with your class
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="class">Select Class *</Label>
            <Select value={formData.classId} onValueChange={(value) => setFormData({ ...formData, classId: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Choose a class" />
              </SelectTrigger>
              <SelectContent>
                {classes.map((cls) => (
                  <SelectItem key={cls.id} value={cls.id}>
                    {cls.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="title">Announcement Title *</Label>
            <Input
              id="title"
              placeholder="e.g., Exam Schedule Update"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="content">Message *</Label>
            <Textarea
              id="content"
              placeholder="Write your announcement..."
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              rows={4}
              required
            />
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="pinned"
              checked={formData.pinned}
              onCheckedChange={(checked) => setFormData({ ...formData, pinned: checked as boolean })}
            />
            <Label htmlFor="pinned" className="text-sm font-normal cursor-pointer">
              Pin this announcement to the top
            </Label>
          </div>

          <div className="flex gap-2 justify-end">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <HeroButton type="submit" disabled={!formData.classId}>
              Post Announcement
            </HeroButton>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
