import { motion } from "framer-motion";
import { User, GraduationCap, Briefcase, Info, Pencil, Trash2, Building2 } from "lucide-react";
import { Contact } from "@/lib/index";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { hoverLift, springPresets } from "@/lib/motion";

interface ContactCardProps {
  contact: Contact;
  onEdit: (contact: Contact) => void;
  onDelete: (id: string) => void;
}

export function ContactCard({ contact, onEdit, onDelete }: ContactCardProps) {
  return (
    <motion.div
      variants={hoverLift}
      initial="rest"
      whileHover="hover"
      layout
      transition={springPresets.snappy}
    >
      <Card className="h-full flex flex-col overflow-hidden border-border bg-card shadow-sm hover:shadow-md transition-shadow">
        <CardHeader className="pb-2 space-y-3">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <User className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground leading-tight">{contact.name}</h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  등록일: {new Date(contact.createdAt).toLocaleDateString('ko-KR')}
                </p>
              </div>
            </div>
            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/10"
                onClick={() => onEdit(contact)}
              >
                <Pencil className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                onClick={() => onDelete(contact.id)}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary" className="bg-accent/50 text-accent-foreground border-none flex items-center gap-1 py-1 px-2.5">
              <GraduationCap className="w-3.5 h-3.5" />
              {contact.course}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="flex-grow space-y-4 py-4">
          <div className="grid gap-3">
            <div className="flex items-start gap-3">
              <Building2 className="w-4 h-4 mt-1 text-primary shrink-0" />
              <div className="space-y-0.5">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">현직 정보</p>
                <p className="text-sm font-semibold text-foreground">
                  {contact.organization}
                </p>
                <p className="text-sm text-muted-foreground">
                  {contact.department} · {contact.position}
                </p>
              </div>
            </div>

            {contact.otherInfo && (
              <div className="flex items-start gap-3 pt-2 border-t border-border/50">
                <Info className="w-4 h-4 mt-1 text-primary shrink-0" />
                <div className="space-y-0.5">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">기타 정보</p>
                  <p className="text-sm text-foreground whitespace-pre-wrap leading-relaxed">
                    {contact.otherInfo}
                  </p>
                </div>
              </div>
            )}
          </div>
        </CardContent>

        <CardFooter className="pt-0 pb-4">
          <div className="w-full flex justify-end items-center">
            <div className="h-1 w-12 bg-primary/20 rounded-full" />
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
