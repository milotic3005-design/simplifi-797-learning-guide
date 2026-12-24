// Guided-path progress shares the app's lessonState store (saved on the device,
// and synced to the account when signed in). The prefix avoids id clashes.
export const learnKey = (n) => `learn-${n}`;
