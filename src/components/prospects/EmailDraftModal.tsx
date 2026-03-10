'use client';

import { useState, useEffect, useCallback } from 'react';
import { Prospect, Contact, EmailTemplate } from '@/lib/types';
import { generateEmailDraft, getDefaultTemplate } from '@/lib/utils/email-drafts';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Copy, Send, AlertCircle } from 'lucide-react';

interface EmailDraftModalProps {
  open: boolean;
  onClose: () => void;
  prospect: Prospect;
  contact: Contact;
}

const TEMPLATE_OPTIONS: { value: EmailTemplate; label: string }[] = [
  { value: 'bid-follow-up', label: 'Bid Follow-Up' },
  { value: 'stale-bid-nudge', label: 'Stale Bid Nudge' },
  { value: 'site-visit-confirm', label: 'Site Visit Confirm' },
  { value: 'weather-delay', label: 'Weather Delay' },
  { value: 'project-status-update', label: 'Project Status Update' },
  { value: 'project-complete-referral-ask', label: 'Project Complete / Referral Ask' },
];

const SENDER_OPTIONS: ('Jesse Weitzel' | 'Kevin Labadie')[] = [
  'Jesse Weitzel',
  'Kevin Labadie',
];

export function EmailDraftModal({ open, onClose, prospect, contact }: EmailDraftModalProps) {
  const defaultTemplate = getDefaultTemplate(prospect);
  const defaultSender: 'Jesse Weitzel' | 'Kevin Labadie' =
    prospect.assignedTo === 'Kevin' ? 'Kevin Labadie' : 'Jesse Weitzel';

  const [template, setTemplate] = useState<EmailTemplate>(defaultTemplate);
  const [sender, setSender] = useState<'Jesse Weitzel' | 'Kevin Labadie'>(defaultSender);
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const regenerateDraft = useCallback(() => {
    const draft = generateEmailDraft({ prospect, contact, template, senderName: sender });
    setSubject(draft.subject);
    setBody(draft.body);
  }, [prospect, contact, template, sender]);

  useEffect(() => {
    if (open) {
      regenerateDraft();
    }
  }, [open, regenerateDraft]);

  const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  const handleCopy = async () => {
    const text = `Subject: ${subject}\n\n${body}`;
    try {
      await navigator.clipboard.writeText(text);
      showToast('Copied to clipboard.');
    } catch {
      showToast('Failed to copy. Please select and copy manually.');
    }
  };

  const handleLogSent = () => {
    showToast('Logged. Send from your email client.');
  };

  const hasEmail = Boolean(contact.email);

  return (
    <Dialog open={open} onOpenChange={(nextOpen) => { if (!nextOpen) onClose(); }}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Draft Email: {prospect.jobName}</DialogTitle>
          <DialogDescription>
            Generate and customize an email draft for this prospect.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-4">
          {/* Template selector */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-muted-foreground">Template</label>
            <Select
              value={template}
              onValueChange={(val) => setTemplate(val as EmailTemplate)}
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {TEMPLATE_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* From selector */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-muted-foreground">From</label>
            <Select
              value={sender}
              onValueChange={(val) => setSender(val as 'Jesse Weitzel' | 'Kevin Labadie')}
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {SENDER_OPTIONS.map((name) => (
                  <SelectItem key={name} value={name}>
                    {name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* To */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-muted-foreground">To</label>
            {hasEmail ? (
              <div className="text-sm text-foreground">{contact.email}</div>
            ) : (
              <div className="flex items-center gap-1.5 text-sm text-red-alert">
                <AlertCircle className="size-3.5" />
                No email on file
              </div>
            )}
          </div>

          {/* Subject */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-muted-foreground">Subject</label>
            <Input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </div>

          {/* Body */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-muted-foreground">Body</label>
            <textarea
              className="w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 resize-y"
              rows={10}
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
          </div>
        </div>

        {/* Toast */}
        {toast && (
          <div className="rounded-md bg-green-deep px-3 py-2 text-xs font-medium text-white">
            {toast}
          </div>
        )}

        <DialogFooter>
          <p className="mr-auto text-xs text-muted-foreground">
            Copy and send from your email client.
          </p>
          <Button variant="outline" onClick={handleCopy}>
            <Copy className="size-3.5" data-icon="inline-start" />
            Copy to Clipboard
          </Button>
          <Button onClick={handleLogSent}>
            <Send className="size-3.5" data-icon="inline-start" />
            Log as Sent
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
