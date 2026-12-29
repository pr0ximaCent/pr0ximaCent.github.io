import fs from "node:fs";
import path from "node:path";

import { profile } from "@/content/profile";
import { type AvatarSprites, spriteNames } from "@/content/tour";

/** Checked at build time so the page never links to a CV or photo that hasn't been added yet. */
export function publicFileExists(file: string): boolean {
    return fs.existsSync(path.join(process.cwd(), "public", file));
}

export function getAssets() {
    return {
        cvHref: publicFileExists(profile.cvFile) ? `/${profile.cvFile}` : undefined,
        photoSrc: publicFileExists(profile.photoFile) ? `/${profile.photoFile}` : undefined,
    };
}

/** Uses drawn avatar images from public/avatar/ only when all five frames are present; otherwise the SVG avatar. */
export function getAvatarSprites(): AvatarSprites | undefined {
    const files = spriteNames.map((name) => `avatar/${name}.png`);
    if (!files.every(publicFileExists)) return undefined;
    return Object.fromEntries(spriteNames.map((name, i) => [name, `/${files[i]}`])) as AvatarSprites;
}
