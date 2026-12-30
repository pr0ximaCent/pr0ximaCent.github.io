import Image from "next/image";
import { useId } from "react";

import type { AvatarSprites, Expression } from "@/content/tour";

// Cartoon portrait of Sabik, facing the viewer: swept-back wavy hair with a lock on the forehead, trimmed beard,
// lavender collared shirt. Head, neck and shoulders share one center line (x = 54). Fixed colors so it looks the same
// in both themes; only the hair outline uses --avatar-rim, which lightens in dark mode.
const C = {
    ink: "#2a1b17",
    skin: "#cd9675",
    skinShade: "#ac7556",
    blush: "#e2826f",
    hair: "#1f1513",
    hairMid: "#3a2824",
    hairShine: "#6d5650",
    stubble: "#3b2a24",
    shirt: "#a8abd8",
    shirtShade: "#8689bf",
    shirtLight: "#bfc2e6",
    eyeWhite: "#fdfbf8",
    iris: "#3b2416",
    pupil: "#140b07",
    mouth: "#4a1d1d",
    teeth: "#fffdf8",
};

const line = { stroke: C.ink, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const face =
    "M30.4 52 C30.4 38 41 32 54 32 C67 32 77.6 38 77.6 52 C78 62 77.6 71 74 79 C70 88 62 95.4 54 95.4 C46 95.4 38 88 34 79 C30.4 71 30 62 30.4 52 Z";
const hair =
    "M30.4 59 C26 54 23.6 45 25.6 36 C23.6 27 29 18.6 37 17 C42 10.6 52 9 58 12 C67 9.4 77 14.6 79.6 23 C85 29 86 38 83 45 C83 51 80.6 56 77.6 59 C78 53 76.4 48.6 73 45.4 C66 47.4 58 46 52 41.6 C47 45.4 40 46.6 35.4 46.4 C32 49.6 30.4 54 30.4 59 Z";
const shirt = "M6 141 C7 122 17 112 34 108 L44 103 Q54 112 64 103 L74 108 C91 112 101 122 102 141 Z";

type Look = { x: number; y: number };

function Eye({ cx, look, lidDrop }: { cx: number; look: Look; lidDrop: number }) {
    const [x, y] = [cx + look.x, 60.6 + look.y];
    return (
        <g className="avatar-eye">
            <path d={`M${cx - 5.6} 61 Q${cx} 53.6 ${cx + 5.6} 61 Q${cx} 67 ${cx - 5.6} 61 Z`} fill={C.eyeWhite} />
            <circle cx={x} cy={y} r={3.1} fill={C.iris} />
            <circle cx={x} cy={y} r={1.5} fill={C.pupil} />
            <circle cx={x + 1.1} cy={y - 1.2} r={0.95} fill={C.eyeWhite} />
            <path
                d={`M${cx - 6} ${60.8 + lidDrop} Q${cx} ${53 + lidDrop} ${cx + 6} ${60.8 + lidDrop}`}
                fill="none"
                {...line}
                strokeWidth={2.2}
            />
        </g>
    );
}

const mouths: Record<Expression, React.ReactNode> = {
    neutral: <path d="M47 80.4 Q54 85 61 80.4" fill="none" {...line} strokeWidth={1.9} />,
    think: <path d="M49 82 Q53.5 80.4 59 81.6" fill="none" {...line} strokeWidth={1.9} />,
    proud: <path d="M46 80 Q55 86.4 62.4 78.6" fill="none" {...line} strokeWidth={1.9} />,
    wave: (
        <>
            <path
                d="M45.6 78.6 Q54 80.4 62.4 78.6 Q61 88 54 88 Q47 88 45.6 78.6 Z"
                fill={C.mouth}
                {...line}
                strokeWidth={1.7}
            />
            <path d="M47 79.6 Q54 81 61 79.6 L60.2 82 Q54 83 47.8 82 Z" fill={C.teeth} />
        </>
    ),
};

// The raised hand: four fingers and a thumb as thick lines, first in ink for the outline, then in skin on top.
const hand = [
    "M104.4 98 L101.6 86",
    "M107.8 97 L107 82.6",
    "M111.2 97.4 L112.4 84",
    "M114 99.4 L117.4 89",
    "M104 103 L97.6 97",
];
const palm = "M103 98 Q109 95 115 99 Q115.6 106 112 110 L105.6 110 Q102.4 105 103 98 Z";
const arm = "M88 124 C94 134 107 138 109 114";

/** Drawn images (e.g. from Picrew): the expression's frame, alternating with the "talk" frame while speaking. */
function SpriteAvatar({
    sprites,
    expression,
    talking,
}: {
    sprites: AvatarSprites;
    expression: Expression;
    talking: boolean;
}) {
    const frame = "relative block h-full w-full";
    return (
        <span className={`${frame} ${talking ? "avatar-talking" : ""}`}>
            <span className="mouth-closed absolute inset-0">
                <Image src={sprites[expression]} alt="" fill sizes="140px" className="object-contain object-bottom" />
            </span>
            {talking && (
                <span className="mouth-open absolute inset-0">
                    <Image src={sprites.talk} alt="" fill sizes="140px" className="object-contain object-bottom" />
                </span>
            )}
        </span>
    );
}

/**
 * Sabik's tour avatar. `talking` flaps the mouth with CSS while the speech bubble types;
 * `expression` changes eyes, brows and mouth, and "wave" raises a hand. With `sprites`, drawn images replace the SVG.
 */
export function Avatar({
    expression,
    talking,
    sprites,
}: {
    expression: Expression;
    talking: boolean;
    sprites?: AvatarSprites;
}) {
    const uid = useId();
    if (sprites) return <SpriteAvatar sprites={sprites} expression={expression} talking={talking} />;
    const look: Look = expression === "think" ? { x: 1.3, y: -1.7 } : { x: 0.7, y: 0 };
    // One raised brow for a smug look, both raised a little when thinking.
    const leftBrow = expression === "think" ? "M36 52 Q42 48 48.6 50.6" : "M36 53 Q42 49 48.6 51.6";
    const rightBrow =
        expression === "proud"
            ? "M59.4 49.6 Q66 45.6 72 50"
            : expression === "think"
              ? "M59.4 50.6 Q66 48 72 52"
              : "M59.4 51.6 Q66 49 72 53";
    const lidDrop = expression === "proud" ? 1 : 0;

    return (
        <svg
            viewBox="0 0 120 140"
            className={`block h-full w-full overflow-visible ${talking ? "avatar-talking" : ""}`}
            aria-hidden="true"
        >
            <defs>
                <clipPath id={`${uid}-shirt`}>
                    <path d={shirt} />
                </clipPath>
                <clipPath id={`${uid}-face`}>
                    <path d={face} />
                </clipPath>
            </defs>

            {/* waving arm, drawn first so the body hides where it joins the shoulder */}
            {expression === "wave" && (
                <g className="avatar-arm">
                    <path d={arm} fill="none" {...line} strokeWidth={17} />
                    <path d={arm} fill="none" stroke={C.shirt} strokeWidth={13} strokeLinecap="round" />
                    <path d={palm} fill={C.skin} {...line} strokeWidth={3.6} />
                    {hand.map((d) => (
                        <path key={d} d={d} fill="none" {...line} strokeWidth={6.6} />
                    ))}
                    {hand.map((d) => (
                        <path key={d} d={d} fill="none" stroke={C.skin} strokeWidth={3.8} strokeLinecap="round" />
                    ))}
                    <path d={palm} fill={C.skin} />
                    <path d="M102.6 111.4 L115 111.4" fill="none" {...line} strokeWidth={6.4} />
                    <path d="M102.6 111.4 L115 111.4" stroke={C.shirtLight} strokeWidth={3} strokeLinecap="round" />
                </g>
            )}

            {/* hair behind the head, with the outline of all the hair: from here it cannot cross the forehead */}
            <path d={hair} fill="none" stroke="var(--avatar-rim)" strokeWidth={4} strokeLinejoin="round" />
            <path
                d="M29 66 C24 58 23 44 27 34 L81 34 C85 44 84 58 79 66 Z"
                fill={C.hair}
                stroke="var(--avatar-rim)"
                strokeWidth={2.2}
                strokeLinejoin="round"
            />

            {/* neck, with the shadow the jaw casts */}
            <path d="M44 86 L43 107 Q54 115 65 107 L64 86 Z" fill={C.skin} {...line} strokeWidth={2} />
            <path d="M44 90 Q54 103 64 90 L64.4 97 Q54 106 43.6 97 Z" fill={C.skinShade} opacity={0.8} />

            {/* lavender collared shirt */}
            <path d={shirt} fill={C.shirt} {...line} strokeWidth={2.2} />
            <g clipPath={`url(#${uid}-shirt)`}>
                <path d="M0 141 C6 122 16 112 28 108 C21 118 19 130 20 141 Z" fill={C.shirtShade} opacity={0.7} />
                <path d="M85 122 C88 128 88 134 87 141" fill="none" stroke={C.shirtShade} strokeWidth={1.6} />
            </g>
            <path d="M44 103 L54 117 L64 103 Q54 109 44 103 Z" fill={C.skin} />
            <path d="M43.4 101 L54 117 L44 121 L36.6 106 Z" fill={C.shirtLight} {...line} strokeWidth={1.8} />
            <path d="M64.6 101 L54 117 L64 121 L71.4 106 Z" fill={C.shirtLight} {...line} strokeWidth={1.8} />
            <path d="M54 118 L54 141" stroke={C.shirtShade} strokeWidth={1.5} />
            <circle cx={57} cy={126} r={1.3} fill={C.shirtShade} />
            <circle cx={57} cy={135} r={1.3} fill={C.shirtShade} />

            {/* ears, then the face over them */}
            <path
                d="M31 58 C25.6 55 23.6 60 24.8 65 C25.8 70 28.6 72.6 32 71"
                fill={C.skin}
                {...line}
                strokeWidth={2}
            />
            <path
                d="M77 58 C82.4 55 84.4 60 83.2 65 C82.2 70 79.4 72.6 76 71"
                fill={C.skin}
                {...line}
                strokeWidth={2}
            />
            <path d={face} fill={C.skin} />

            <g clipPath={`url(#${uid}-face)`}>
                {/* trimmed beard along the jaw, joined to a light moustache */}
                <path
                    d="M29 62 C31 72 34 77.4 40 77.6 C44 74.6 49 73.8 54 75.2 C59 73.8 64 74.6 68 77.6 C74 77.4 77 72 79 62 L80 98 L28 98 Z"
                    fill={C.stubble}
                    opacity={0.6}
                />
                <path d="M48 89.4 Q54 92 60 89.4 L58.4 96 L49.6 96 Z" fill={C.stubble} opacity={0.5} />
                <path d="M29 50 C36 43 72 43 79 50 L79 40 L29 40 Z" fill={C.skinShade} opacity={0.35} />
            </g>
            <path d={face} fill="none" {...line} strokeWidth={2.2} />
            <ellipse cx={37.6} cy={70} rx={3.8} ry={2.2} fill={C.blush} opacity={0.35} />
            <ellipse cx={70.4} cy={70} rx={3.8} ry={2.2} fill={C.blush} opacity={0.35} />

            {/* swept-back hair: one silhouette, then strands and shine on top */}
            <path d={hair} fill={C.hair} stroke={C.hair} strokeWidth={1.4} strokeLinejoin="round" />
            <g fill="none" stroke={C.hairMid} strokeWidth={1.6} strokeLinecap="round">
                <path d="M52 40 C54 31 62 25 72 25" />
                <path d="M57 43 C60 36 68 31.6 78 33" />
                <path d="M66 45.4 C69 41 75 38.6 81 40" />
                <path d="M47 41.6 C45 32 39 27 31 28" />
                <path d="M41 44.6 C38 38 33 35.4 28 36.6" />
            </g>
            <g fill="none" stroke={C.hairShine} strokeWidth={2.2} strokeLinecap="round" opacity={0.85}>
                <path d="M57 19 C62 16.4 69 17 73 20.4" />
                <path d="M36 23.4 C39 19.6 43.6 17.6 48 17.4" />
            </g>

            {/* the lock that falls onto the forehead */}
            <path
                d="M53.4 40.4 C47 42 43.4 45.6 43 50.4 C45.4 47.4 49.6 46 55.6 45 Z"
                fill={C.hair}
                stroke={C.hair}
                strokeWidth={1.4}
                strokeLinejoin="round"
            />

            {/* brows, eyes, nose */}
            <g fill="none" stroke={C.hair} strokeWidth={3} strokeLinecap="round">
                <path d={leftBrow} />
                <path d={rightBrow} />
            </g>
            <Eye cx={42.6} look={look} lidDrop={lidDrop} />
            <Eye cx={65.4} look={look} lidDrop={lidDrop} />
            <path d="M50.4 70.4 Q54 73.4 57.6 70.4" fill="none" {...line} strokeWidth={1.7} />

            {/* mouth: while talking, alternate between open and the expression's resting mouth */}
            <g className="mouth-closed">{mouths[expression]}</g>
            {talking && (
                <g className="mouth-open">
                    <path
                        d="M48 79.4 Q54 78.8 60 79.4 Q59.4 86.8 54 86.8 Q48.6 86.8 48 79.4 Z"
                        fill={C.mouth}
                        {...line}
                        strokeWidth={1.6}
                    />
                    <path d="M49 79.9 Q54 79.4 59 79.9 L58.6 81.6 Q54 82 49.4 81.6 Z" fill={C.teeth} />
                </g>
            )}
        </svg>
    );
}
