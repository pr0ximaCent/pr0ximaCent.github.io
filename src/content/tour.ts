export type Expression = "neutral" | "wave" | "think" | "proud";

/** Optional drawn avatar (e.g. exported from Picrew): one image per expression plus an open-mouth "talk" frame. */
export type AvatarSprites = Record<Expression | "talk", string>;
export const spriteNames: (Expression | "talk")[] = ["neutral", "talk", "wave", "think", "proud"];

export type TourStop = {
    /** id of the element to scroll to and highlight. */
    target: string;
    text: string;
    expression: Expression;
    block?: ScrollLogicalPosition;
};

export const greeting = "Hi, I'm a pocket-sized Sabik. Want the 40-second version of this page?";

export const tourStops: TourStop[] = [
    {
        target: "question",
        text: "Everything I work on comes back to one question: can AI stay reliable when the stakes are high?",
        expression: "neutral",
        block: "center",
    },
    {
        target: "trajectory",
        text: "I've come at it three ways: measuring reliability, checking explanations, and grounding what models generate. Next, I want to learn how brains handle it.",
        expression: "think",
        block: "center",
    },
    {
        target: "work-rerank-rrg",
        text: "My latest paper checks retrieved evidence against the X-ray before a radiology report is written. Phrase-level F1 went up by as much as 71.8%.",
        expression: "proud",
        // Tall targets align to the top so the speech bubble at the bottom doesn't cover them.
        block: "start",
    },
    {
        target: "work-sysmodeler",
        text: "The same idea runs in production. At SysModeler, hallucinated requirements dropped from about 86% to under 5%.",
        expression: "proud",
        block: "start",
    },
    {
        target: "credit-figure",
        text: "This is what I want to study next: when a reward arrives late, how does a brain know which earlier activity earned it?",
        expression: "think",
        block: "start",
    },
    {
        target: "contact-actions",
        text: "That's the short version. My CV is right here, and I'd love to hear from you.",
        expression: "wave",
        block: "center",
    },
];
