// Edit the game messages here.
// Each message needs: id, channel, from, text, answer ("scam" or "safe"), why.
// All names and websites are fictional. Links are shown as plain text only.

const messages = [
  {
    id: 1,
    channel: 'SMS',
    from: 'AlWahaBank',
    text: 'Your corporate token expires today. Renew now: alwaha-secure-token.com/renew',
    answer: 'scam',
    why: "The website isn't the bank's real address, and the bank never sends token links by SMS.",
  },
  {
    id: 2,
    channel: 'Email',
    from: 'IT Service Desk <itservice@alwahabank.com>',
    text: 'Planned system maintenance this Friday 02:00–04:00. No action is required.',
    answer: 'safe',
    why: "It comes from the real bank address and doesn't ask you to click or do anything.",
  },
  {
    id: 3,
    channel: 'WhatsApp',
    from: '+971 55 123 4567 "Al Waha HR"',
    text: 'Ramadan Kareem 🌙 Staff get an exclusive Eid bonus. Claim before Iftar: bit.ly/alwaha-eid',
    answer: 'scam',
    why: 'HR never pays bonuses through WhatsApp links, and the deadline is there to rush you.',
  },
  {
    id: 4,
    channel: 'Email',
    from: 'Settlements Team <settlements@alwaha-correspondent.co>',
    text: "URGENT: Please update our bank account details before today's cut-off. New details attached.",
    answer: 'scam',
    why: "The address only looks like a real partner's, and a change to payment details must always be confirmed by phone using a number you already have.",
  },
  {
    id: 5,
    channel: 'Email',
    from: 'Treasury Reports <treasury-reports@alwahabank.com>',
    text: 'Your weekly reconciliation report is ready in the internal reporting system.',
    answer: 'safe',
    why: "It's a routine automated message from a real internal address, with nothing to click.",
  },
  {
    id: 6,
    channel: 'Email',
    from: 'Central Bank Compliance <compliance@cb-regulatory-notice.com>',
    text: 'Complete this anti-money-laundering questionnaire within 24 hours or face penalties. Log in with your bank password here.',
    answer: 'scam',
    why: 'Regulators never ask for your password by email. Threats and short deadlines are classic pressure tricks.',
  },
  {
    id: 7,
    channel: 'Teams chat',
    from: 'Khalid – Head of Operations (External)',
    text: "I'm in a board meeting and can't talk. Release the pending payment to Al Noor Trading now, I'll approve it later.",
    answer: 'scam',
    why: "It's an external account pretending to be a manager, and nobody can skip the approval process.",
  },
  {
    id: 8,
    channel: 'Email',
    from: 'Fraud Operations <fraudops@alwahabank.com>',
    text: 'A customer account has been flagged. Please review it in Case Manager today.',
    answer: 'safe',
    why: 'It sounds urgent, but it comes from the real bank address and only points you to an internal system.',
  },
  {
    id: 9,
    channel: 'SMS',
    from: 'AlWahaBank',
    text: 'Your login code is 482913. Never share this code. We will never call to ask for it.',
    answer: 'safe',
    why: 'This is a code you asked for yourself. It only becomes dangerous if someone asks you for it.',
  },
  {
    id: 10,
    channel: 'WhatsApp',
    from: '+966 50 987 6543 "Mr. Faisal (VIP client)"',
    text: "I changed my phone. Please transfer AED 250,000 to my new account today, I'll sign the forms later.",
    answer: 'scam',
    why: 'Real clients go through official channels. Always check their identity using the contact details on file.',
  },
]

export default messages
