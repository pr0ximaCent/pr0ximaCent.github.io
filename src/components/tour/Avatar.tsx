import Image from "next/image";
import { useId } from "react";

import type { AvatarSprites, Expression } from "@/content/tour";

// Cartoon portrait of Sabik, three-quarter view facing the speech bubble: slicked-back wavy hair with a lock on the
// forehead, trimmed beard line with goatee, lavender collared shirt. Fixed colors so it looks the same in both themes;
// only the hair outline uses --avatar-rim, which lightens in dark mode.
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

type Look = { x: number; y: number };

function Eye({
    white,
    lash,
    lower,
    iris,
    r,
    look,
}: {
    white: string;
    lash: string;
    lower: string;
    iris: [number, number];
    r: number;
    look: Look;
}) {
    const [cx, cy] = [iris[0] + look.x, iris[1] + look.y];
    return (
        <g className="avatar-eye">
            <path d={white} fill={C.eyeWhite} />
            <circle cx={cx} cy={cy} r={r} fill={C.iris} />
            <circle cx={cx + 0.2} cy={cy + 0.1} r={r * 0.48} fill={C.pupil} />
            <circle cx={cx + r * 0.35} cy={cy - r * 0.4} r={r * 0.3} fill={C.eyeWhite} />
            <path d={lower} fill="none" stroke={C.ink} strokeWidth={0.9} strokeLinecap="round" opacity={0.55} />
            <path d={lash} fill="none" {...line} strokeWidth={2.3} />
        </g>
    );
}

const mouths: Record<Expression, React.ReactNode> = {
    neutral: (
        <>
            <path d="M70 80.6 Q75.5 82.6 80.6 79.8" fill="none" {...line} strokeWidth={1.7} />
            <path
                d="M73.5 83.2 Q75.8 84 78 82.9"
                fill="none"
                stroke={C.skinShade}
                strokeWidth={1.2}
                strokeLinecap="round"
            />
        </>
    ),
    think: (
        <>
            <path d="M71.5 81.6 Q75 80.6 78.8 81.4" fill="none" {...line} strokeWidth={1.7} />
            <path
                d="M73.5 83.6 Q75.3 84.2 77 83.5"
                fill="none"
                stroke={C.skinShade}
                strokeWidth={1.1}
                strokeLinecap="round"
            />
        </>
    ),
    proud: (
        <>
            <path d="M70 81.4 Q76 81.6 82 77.6" fill="none" {...line} strokeWidth={1.8} />
            <path d="M81.4 76.4 Q83 77.4 82.6 79" fill="none" {...line} strokeWidth={1.2} />
        </>
    ),
    wave: (
        <>
            <path
                d="M68.5 78.6 Q75 79.4 82.2 77.4 Q80.2 87.2 74 86.8 Q69.6 85.8 68.5 78.6 Z"
                fill={C.mouth}
                {...line}
                strokeWidth={1.7}
            />
            <path d="M69.6 79.2 Q75 79.9 81.2 78.3 L80.6 80.6 Q75 81.6 70.2 81 Z" fill={C.teeth} />
        </>
    ),
};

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
    const look: Look = expression === "think" ? { x: 0.9, y: -1.1 } : { x: 0.5, y: 0 };
    const nearBrow =
        expression === "think" ? "M49.5 52.2 C53 49.4 58.6 48.4 64.4 49.6" : "M49.5 54.6 C53 51.8 58.6 50.8 64.4 52";
    const farBrow =
        expression === "proud" ? "M72.4 49.8 C76.6 48 81 48 85 50.2" : "M72.4 52 C76.6 50.2 81 50.2 85 52.4";
    // A smug look lowers the upper lids a little.
    const lidDrop = expression === "proud" ? 1.2 : 0;

    return (
        <svg
            viewBox="0 0 120 140"
            className={`block h-full w-full overflow-visible ${talking ? "avatar-talking" : ""}`}
            aria-hidden="true"
        >
            <defs>
                <clipPath id={`${uid}-shirt`}>
                    <path d="M8 141 C10 121 24 109 42 104.5 L50 101 C56 105 63 106 69 102 L78 105 C95 109 108 121 112 141 Z" />
                </clipPath>
            </defs>

            {/* waving arm, drawn first so the body hides where it joins the shoulder */}
            {expression === "wave" && (
                <g className="avatar-arm">
                    <path d="M95 131 C99 119 102 109 105 99" fill="none" {...line} strokeWidth={13} />
                    <path
                        d="M95 131 C99 119 102 109 105 99"
                        fill="none"
                        stroke={C.shirt}
                        strokeWidth={9.4}
                        strokeLinecap="round"
                    />
                    <path
                        d="M100.5 99 C98.5 93 99 87 101 84 L100.5 77.5 C100.3 75.5 103.3 75 103.7 77 L105 83 L105 73.5 C105 71.5 108 71.5 108 73.5 L108.4 82.5 L110.2 74.5 C110.6 72.6 113.5 73.1 113.2 75 L112 83.5 L114.6 78.5 C115.5 76.8 118.2 77.9 117.5 79.8 L114 91 C112.5 97 109 100 104.5 100 C103 100 101.5 99.8 100.5 99 Z"
                        fill={C.skin}
                        {...line}
                        strokeWidth={2}
                    />
                    <path
                        d="M104 92 Q107.5 93.5 110.5 91"
                        fill="none"
                        stroke={C.skinShade}
                        strokeWidth={1.2}
                        strokeLinecap="round"
                    />
                </g>
            )}

            {/* lavender collared shirt */}
            <path
                d="M8 141 C10 121 24 109 42 104.5 L50 101 C56 105 63 106 69 102 L78 105 C95 109 108 121 112 141 Z"
                fill={C.shirt}
                {...line}
                strokeWidth={2.2}
            />
            <g clipPath={`url(#${uid}-shirt)`}>
                <path d="M8 141 C10 123 22 112 36 107 C30 116 27 128 28 141 Z" fill={C.shirtShade} opacity={0.7} />
                <path d="M84 112 C88 120 89 130 88 141" fill="none" stroke={C.shirtShade} strokeWidth={1.6} />
                <path d="M36 118 C38 126 38 134 37 141" fill="none" stroke={C.shirtShade} strokeWidth={1.6} />
            </g>

            {/* neck, with the shadow the jaw casts */}
            <path d="M51 84 L50 103 Q59 108 69 103 L67 89 Z" fill={C.skin} {...line} strokeWidth={2} />
            <path
                d="M50.6 87 C56 94 62 95 67.3 92 L67.6 97 C61 100 55 99 50.4 94 Z"
                fill={C.skinShade}
                opacity={0.85}
            />
            <path d="M50.5 101 L59.5 112.5 L68.5 101.5 Z" fill={C.skin} />
            <path d="M43 104 L50 99.5 L58 112 L48 110 Z" fill={C.shirtLight} {...line} strokeWidth={1.8} />
            <path d="M77 104.5 L68.5 100.5 L61 112 L72 111 Z" fill={C.shirtLight} {...line} strokeWidth={1.8} />
            <path d="M59.8 112.5 L58 141" stroke={C.shirtShade} strokeWidth={1.4} />
            <circle cx={59.4} cy={120} r={1.3} fill={C.shirtShade} />
            <circle cx={58.8} cy={131} r={1.3} fill={C.shirtShade} />

            {/* face, turned three-quarters toward the right */}
            <path
                d="M45 52 C45 38 56 29 68 29 C80 29 88 38 88.5 52 C89 58 90.5 63 88.5 68 C87 78 81 88 73 93 C67 96.5 59 95 53 89 C48 84 45 77 44.5 69 C44.2 63 44.5 57 45 52 Z"
                fill={C.skin}
                {...line}
                strokeWidth={2.2}
            />

            {/* beard line: stubble along the jaw, goatee and a light moustache */}
            <path
                d="M45.5 72 C47 81 53 89 61 93 C66 95.5 71 95.5 75 93 C79 90.5 83 85 86 79 C83 83 79 86 75 87.5 C69 89.5 63 89 58 86 C52 82.5 48 78 45.5 72 Z"
                fill={C.stubble}
                opacity={0.62}
            />
            <path
                d="M67.6 87.6 C69.6 93 76.4 93 78.6 87.6 C76.4 89.4 69.8 89.4 67.6 87.6 Z"
                fill={C.stubble}
                opacity={0.85}
            />
            <path
                d="M70.5 84.6 C72.5 86.6 75.5 86.6 77 84.4 C75 85.2 72.6 85.3 70.5 84.6 Z"
                fill={C.stubble}
                opacity={0.75}
            />
            <path
                d="M69.5 77.4 C72.5 75.6 77 75.4 81.5 76.6 C78 76.9 73 77.4 69.5 78.6 Z"
                fill={C.stubble}
                opacity={0.65}
            />

            <ellipse cx={55} cy={72} rx={4.5} ry={2.4} fill={C.blush} opacity={0.35} />
            <ellipse cx={84.6} cy={72.6} rx={2.6} ry={2} fill={C.blush} opacity={0.35} />

            {/* slicked-back hair: one silhouette, then strands and shine on top */}
            <path
                d="M48 52 C52 46 60 43 68 43 C77 43 84 45 88.5 50 L88.6 53 C83 48 76 46.5 68 46.5 C60 46.5 53 49 48.5 55 Z"
                fill={C.skinShade}
                opacity={0.35}
            />
            <path
                d="M89 47 C95 41 94 32 88.5 26.5 C90.5 21 84.5 15 76.5 15 C71 11 62 11 56 14 C50 11.5 42 14.5 39 20 C32 22 28 30 29 37.5 C26 44 27 52 30 58 C31 65 34 70 37 74 C39 77 42 77 44 74 C44 70 44.5 64 45 58 C45.5 54 46.5 51 48 49 C52 44 59 41 68 41 C77 41 84 43 89 47 Z"
                fill={C.hair}
                stroke="var(--avatar-rim)"
                strokeWidth={2.2}
                strokeLinejoin="round"
            />
            <g fill="none" stroke={C.hairMid} strokeWidth={1.6} strokeLinecap="round">
                <path d="M87 40 C82 35 76 34 70 35 C63 31 55 31 49 35 C43 37 39 42 36 49" />
                <path d="M86 30 C80 23 70 21 62 23 C55 20 46 22 40 28 C36 31 33 36 32 42" />
                <path d="M81 44 C74 40 66 40 59 42 C53 43 48 47 45 53" />
                <path d="M33 50 C32 57 34 64 38 70" />
            </g>
            <g fill="none" stroke={C.hairShine} strokeWidth={2.2} strokeLinecap="round" opacity={0.85}>
                <path d="M60 17.5 C67 15.5 74 17 79 20" />
                <path d="M44 22 C41 24 38.5 27 37 31" />
                <path d="M66 27 C71 26 76 27.5 80 30" />
            </g>

            <path
                d="M37.5 72 C35 76 35.5 80 39 81.5 C38.5 78.5 39.5 76 41.5 74.5 Z"
                fill={C.hair}
                stroke="var(--avatar-rim)"
                strokeWidth={1.6}
                strokeLinejoin="round"
            />

            {/* ear, in front of the hair behind it */}
            <path d="M45.4 58 C40 55 36 58 36.5 64 C37 70 40 73 45.4 72" fill={C.skin} {...line} strokeWidth={2} />
            <path
                d="M43 61 C40 61 39.5 64.5 41.5 67"
                fill="none"
                stroke={C.skinShade}
                strokeWidth={1.4}
                strokeLinecap="round"
            />

            {/* the lock that falls onto the forehead */}
            <path
                d="M59 41.2 C53 43 49.6 47.6 49.8 52.6 C50 55 51.2 56.8 52.8 57.6 C52.2 54.8 52.6 51.8 54.6 49.2 C56.2 47.2 58.8 45.4 62.2 44 Z"
                fill={C.hair}
                {...line}
                strokeWidth={1.6}
            />

            {/* brows, eyes, nose */}
            <g fill="none" stroke={C.hair} strokeWidth={3.3} strokeLinecap="round">
                <path d={nearBrow} />
                <path d={farBrow} strokeWidth={2.9} />
            </g>
            <Eye
                white="M50 62.2 Q57 56.6 65 61 Q58.4 66.4 50 62.2 Z"
                lash={`M49.4 ${61.8 + lidDrop} Q57 ${55.6 + lidDrop} 65.6 ${60.4 + lidDrop} L67.2 ${59.4 + lidDrop}`}
                lower="M51.4 63.8 Q58.4 66 64 63"
                iris={[59, 61.7]}
                r={3.2}
                look={look}
            />
            <Eye
                white="M72.6 61.6 Q78.2 57.2 83.6 60.6 Q78.8 65 72.6 61.6 Z"
                lash={`M72.2 ${61.2 + lidDrop} Q78.2 ${56.2 + lidDrop} 84.2 ${60.1 + lidDrop}`}
                lower="M73.8 63.2 Q78.8 64.8 83 62.4"
                iris={[78.6, 61.5]}
                r={2.8}
                look={look}
            />
            <path
                d="M84.6 66 C85.4 68 86.2 69.8 86.2 71 C85.4 72.8 83.2 73.2 81.2 72.4"
                fill="none"
                {...line}
                strokeWidth={1.6}
            />
            <path d="M80.8 71.6 Q81.6 70.8 82.4 71.4" fill="none" {...line} strokeWidth={1} />

            {/* mouth: while talking, alternate between open and the expression's resting mouth */}
            <g className="mouth-closed">{mouths[expression]}</g>
            {talking && (
                <g className="mouth-open">
                    <path
                        d="M70 79.4 Q75.2 79 80.6 79.2 Q78.2 85.6 73.8 85.2 Q70.6 84.2 70 79.4 Z"
                        fill={C.mouth}
                        {...line}
                        strokeWidth={1.6}
                    />
                    <path d="M70.8 79.6 Q75.2 79.3 80 79.4 L79.4 80.9 Q75.2 81.2 71.2 81 Z" fill={C.teeth} />
                </g>
            )}
        </svg>
    );
}
