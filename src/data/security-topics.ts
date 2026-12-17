// The words on the security information pages.
export const securityTopics = {
  unlock: {
    option: 'Fingerprint or face unlock',
    title: 'Choose how to unlock your app.',
    text: 'Use fingerprint or face unlock if your device and account support it.',
    boxTitle: 'Fingerprint or face unlock',
    boxText: 'Not available in this demo',
  },
  devices: {
    option: 'Trusted devices',
    title: 'Your devices.',
    text: 'See devices linked to your account. Removing a device needs a security check.',
    boxTitle: 'Manage devices',
    boxText: 'No live device details in this demo',
  },
  newDevice: {
    option: 'Approve new device',
    title: 'New device.',
    text: 'If asked, complete the security check on a new device before accessing your money.',
    boxTitle: 'Approve device',
    boxText: 'No device is waiting for approval',
  },
  alerts: {
    option: 'Security alerts',
    title: 'Security alerts.',
    text: "Check alerts for unusual activity. Get help if you don't recognize an alert.",
    boxTitle: 'Account activity',
    boxText: 'No live alerts in this demo',
  },
  restrictions: {
    option: 'Account restrictions',
    title: 'Account restrictions.',
    text: 'Some actions may be blocked while an account is being reviewed.',
    boxTitle: 'Account status',
    boxText: 'No restrictions on your account',
  },
  recovery: {
    option: 'Account recovery',
    title: 'Recover your account.',
    text: "Use account recovery if you can't log in. Get help if it doesn't work.",
    boxTitle: 'Recovery support',
    boxText: 'You may need to verify your identity',
  },
};

export type SecurityTopic = keyof typeof securityTopics;
