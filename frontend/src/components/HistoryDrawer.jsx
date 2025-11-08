import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from './ui/sheet';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Trash2, Clock } from 'lucide-react';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';

export const HistoryDrawer = ({ open, onOpenChange }) => {
  const [history, setHistory] = useState([]);
  const [deleteId, setDeleteId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      loadHistory();
    }
  }, [open]);

  const loadHistory = () => {
    const stored = JSON.parse(localStorage.getItem('mathHistory') || '[]');
    setHistory(stored);
  };

  const handleDelete = (id) => {
    const updated = history.filter(h => h.id !== id);
    localStorage.setItem('mathHistory', JSON.stringify(updated));
    setHistory(updated);
    setDeleteId(null);
    toast.success('Problem deleted from history');
  };

  const handleClearAll = () => {
    localStorage.setItem('mathHistory', '[]');
    setHistory([]);
    setDeleteId(null);
    toast.success('History cleared');
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
          <SheetHeader>
            <SheetTitle className="text-2xl">Solution History</SheetTitle>
          </SheetHeader>
          
          {history.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Clock className="w-16 h-16 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No solved problems yet</p>
              <p className="text-sm text-muted-foreground mt-2">Upload an image to get started!</p>
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              <div className="flex justify-end">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setDeleteId('all')}
                  className="text-destructive hover:text-destructive hover:bg-destructive/10"
                >
                  Clear All
                </Button>
              </div>
              
              {history.map((item) => (
                <Card
                  key={item.id}
                  className="p-4 hover:shadow-medium transition-all duration-300 cursor-pointer border-primary/10"
                  onClick={() => {
                    navigate(`/solution/${item.id}`);
                    onOpenChange(false);
                  }}
                >
                  <div className="flex gap-3">
                    <div className="flex-1">
                      <p className="font-semibold text-lg mb-2">{item.problem}</p>
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge variant="secondary" className="bg-primary/10 text-primary border-0">
                          {(item.confidence * 100).toFixed(0)}% confidence
                        </Badge>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {formatDate(item.timestamp)}
                        </span>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => {
                        e.stopPropagation();
                        setDeleteId(item.id);
                      }}
                      className="flex-shrink-0 hover:bg-destructive/10 hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </SheetContent>
      </Sheet>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {deleteId === 'all' ? 'Clear All History?' : 'Delete Problem?'}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {deleteId === 'all'
                ? 'This will permanently delete all your solved problems from history.'
                : 'This will permanently delete this problem from your history.'}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteId === 'all' ? handleClearAll() : handleDelete(deleteId)}
              className="bg-destructive hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default HistoryDrawer;
