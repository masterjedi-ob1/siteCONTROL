import { Prospect, Contact, EmailTemplate } from '@/lib/types';

interface EmailDraftInput {
  prospect: Prospect;
  contact: Contact;
  template: EmailTemplate;
  senderName: 'Jesse Weitzel' | 'Kevin Labadie';
}

interface EmailDraft {
  to: string;
  subject: string;
  body: string;
  templateUsed: EmailTemplate;
}

const parseFirstName = (fullName: string): string => {
  const first = fullName.split(' ')[0] ?? 'there';
  return first;
};

const formatWorkTypes = (workTypes: string[]): string => {
  if (workTypes.length === 0) return 'your project';
  if (workTypes.length === 1) return workTypes[0].toLowerCase();
  const last = workTypes[workTypes.length - 1].toLowerCase();
  const rest = workTypes.slice(0, -1).map((w) => w.toLowerCase());
  return `${rest.join(', ')} and ${last}`;
};

const formatBidDate = (dateStr?: string): string => {
  if (!dateStr) return 'recently';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
};

export const generateEmailDraft = (input: EmailDraftInput): EmailDraft => {
  const { prospect, contact, template, senderName } = input;
  const firstName = parseFirstName(contact.name);
  const workDesc = formatWorkTypes(prospect.workTypes);
  const signOff = `${senderName}\nSite Technology, Inc.`;

  const to = contact.email ?? '';

  const templates: Record<EmailTemplate, { subject: string; body: string }> = {
    'bid-follow-up': {
      subject: `Following up: ${prospect.jobName} bid`,
      body: [
        `${firstName},`,
        '',
        `Just following up on the bid we sent over on ${formatBidDate(prospect.bidSentAt)} for the ${workDesc} work at ${prospect.address}. We want to make sure you had a chance to review everything and that the scope lines up with what you had in mind.`,
        '',
        `Do you have questions on the bid? We are happy to walk through any details or adjust if needed.`,
        '',
        signOff,
      ].join('\n'),
    },
    'stale-bid-nudge': {
      subject: `Checking in: ${prospect.jobName}`,
      body: [
        `${firstName},`,
        '',
        `It has been a little while since we sent the proposal for the ${workDesc} project at ${prospect.address}. We know timing does not always line up, and we wanted to check back in.`,
        '',
        `The scope we quoted is still something we can deliver on this season. Still interested in getting this done this season? If anything has changed on your end, just let us know and we will update accordingly.`,
        '',
        signOff,
      ].join('\n'),
    },
    'site-visit-confirm': {
      subject: `Site visit: ${prospect.jobName}`,
      body: [
        `${firstName},`,
        '',
        `We would like to get a site visit scheduled for the ${workDesc} project at ${prospect.address}. This will help us get accurate measurements and put together the best proposal for your needs.`,
        '',
        `What does your availability look like this week or next? We are flexible and can work around your schedule.`,
        '',
        signOff,
      ].join('\n'),
    },
    'weather-delay': {
      subject: `Weather update: ${prospect.jobName}`,
      body: [
        `${firstName},`,
        '',
        `Wanted to give you a heads up that we are looking at some weather that may push our timeline on the ${workDesc} work at ${prospect.address}. Surface work requires dry conditions to ensure quality, and we do not want to compromise the end result.`,
        '',
        `We will keep you posted as the forecast clears up. Appreciate your patience on this.`,
        '',
        signOff,
      ].join('\n'),
    },
    'project-status-update': {
      subject: `Project update: ${prospect.jobName}`,
      body: [
        `${firstName},`,
        '',
        `Quick update on the ${workDesc} project at ${prospect.address}. The crew is making solid progress and things are tracking well. We will continue to keep you in the loop as we hit key milestones.`,
        '',
        `If you have any questions or want to swing by the site, feel free to reach out anytime.`,
        '',
        signOff,
      ].join('\n'),
    },
    'project-complete-referral-ask': {
      subject: `Great working with you: ${prospect.jobName}`,
      body: [
        `${firstName},`,
        '',
        `Really enjoyed working on the ${workDesc} project at ${prospect.address}. We hope the end result is exactly what you were looking for. It was a fun one to put together.`,
        '',
        `If you know anyone else looking at court work this season, we would appreciate the referral. Word of mouth from customers like you is how we keep the pipeline full.`,
        '',
        signOff,
      ].join('\n'),
    },
  };

  const selected = templates[template];

  return {
    to,
    subject: selected.subject,
    body: selected.body,
    templateUsed: template,
  };
};

export const getDefaultTemplate = (prospect: Prospect): EmailTemplate => {
  if (prospect.status === 'Bid sent') {
    const bidDate = prospect.bidSentAt ?? prospect.lastActionAt;
    const daysSince = Math.floor(
      (Date.now() - new Date(bidDate).getTime()) / (1000 * 60 * 60 * 24),
    );
    if (daysSince >= 22) return 'stale-bid-nudge';
    return 'bid-follow-up';
  }
  if (prospect.status === 'Site visit needed') return 'site-visit-confirm';
  if (prospect.status === 'Won') return 'project-complete-referral-ask';
  return 'bid-follow-up';
};
