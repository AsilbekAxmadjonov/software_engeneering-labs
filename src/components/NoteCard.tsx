import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";

interface NoteCardProps {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

const NoteCard = ({ id, title, content, createdAt, onEdit, onDelete }: NoteCardProps) => {
  return (
    <Card className="p-4 hover:shadow-lg transition-all duration-300 bg-card border-border group">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-lg text-foreground line-clamp-1">{title}</h3>
        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onEdit(id)}
            className="h-8 w-8 text-muted-foreground hover:text-accent"
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(id)}
            className="h-8 w-8 text-muted-foreground hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <p className="text-muted-foreground text-sm line-clamp-3 mb-3">{content}</p>
      <p className="text-xs text-muted-foreground">
        {createdAt.toLocaleDateString()} {createdAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </p>
    </Card>
  );
};

export default NoteCard;
