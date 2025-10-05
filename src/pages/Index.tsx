import { useState } from "react";
import { Plus, StickyNote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import NoteCard from "@/components/NoteCard";
import NoteDialog from "@/components/NoteDialog";
import { useToast } from "@/hooks/use-toast";

interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
}

const Index = () => {
  const [notes, setNotes] = useState<Note[]>([
    {
      id: "1",
      title: "Welcome to Notes App",
      content: "This is your first note. Click the edit icon to modify it or the trash icon to delete it.",
      createdAt: new Date(),
    },
  ]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const { toast } = useToast();

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddNote = (title: string, content: string) => {
    const newNote: Note = {
      id: Date.now().toString(),
      title,
      content,
      createdAt: new Date(),
    };
    setNotes([newNote, ...notes]);
    toast({
      title: "Note added",
      description: "Your note has been created successfully.",
    });
  };

  const handleEditNote = (title: string, content: string) => {
    if (editingNote) {
      setNotes(
        notes.map((note) =>
          note.id === editingNote.id
            ? { ...note, title, content }
            : note
        )
      );
      toast({
        title: "Note updated",
        description: "Your changes have been saved.",
      });
      setEditingNote(null);
    }
  };

  const handleDeleteNote = (id: string) => {
    setNotes(notes.filter((note) => note.id !== id));
    toast({
      title: "Note deleted",
      description: "The note has been removed.",
      variant: "destructive",
    });
  };

  const openEditDialog = (id: string) => {
    const note = notes.find((n) => n.id === id);
    if (note) {
      setEditingNote(note);
      setIsDialogOpen(true);
    }
  };

  const closeDialog = () => {
    setIsDialogOpen(false);
    setEditingNote(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <StickyNote className="h-6 w-6 text-primary" />
              </div>
              <h1 className="text-3xl font-bold text-foreground">My Notes</h1>
            </div>
            <Button
              onClick={() => setIsDialogOpen(true)}
              size="lg"
              className="gap-2"
            >
              <Plus className="h-5 w-5" />
              Add Note
            </Button>
          </div>
          <Input
            type="text"
            placeholder="Search notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="max-w-md bg-input"
          />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {filteredNotes.length === 0 ? (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
              <StickyNote className="h-8 w-8 text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-semibold mb-2 text-foreground">
              {searchQuery ? "No notes found" : "No notes yet"}
            </h2>
            <p className="text-muted-foreground mb-6">
              {searchQuery
                ? "Try a different search term"
                : "Start by creating your first note"}
            </p>
            {!searchQuery && (
              <Button onClick={() => setIsDialogOpen(true)} size="lg" className="gap-2">
                <Plus className="h-5 w-5" />
                Create Note
              </Button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredNotes.map((note) => (
              <NoteCard
                key={note.id}
                {...note}
                onEdit={openEditDialog}
                onDelete={handleDeleteNote}
              />
            ))}
          </div>
        )}
      </main>

      <NoteDialog
        isOpen={isDialogOpen}
        onClose={closeDialog}
        onSave={editingNote ? handleEditNote : handleAddNote}
        initialTitle={editingNote?.title}
        initialContent={editingNote?.content}
        mode={editingNote ? "edit" : "add"}
      />
    </div>
  );
};

export default Index;
