import fakdExample from "@/assets/imaging/fakd-lime.webp";
import fakdFigure from "@/assets/imaging/fakd-xai.webp";
import hippocampusFigure from "@/assets/imaging/hippocampus.webp";
import mravitExample from "@/assets/imaging/mravit-lime.webp";
import mravitFigure from "@/assets/imaging/mravit-xai.webp";
import posterPreview from "@/assets/imaging/rerank-rrg-poster.webp";
import rerankFigure from "@/assets/imaging/rerank-rrg.webp";
import skinFigure from "@/assets/imaging/skin-lesion.webp";
import type { Link, Picture } from "@/content/more";

// Content for /medical-imaging. Papers take their title, authors, venue and paper link from publications.ts.

export type Figure = Picture & { caption?: string };

type Body = {
    figure: Figure;
    /** Real images with the model's explanation, shown under the diagram. */
    example?: Figure;
    problem: string;
    approach: string;
    /** Give the condition a number was measured under, not only the number. */
    result?: string;
    links: Link[];
};

export type ImagingPaper = Body & { pubId: string; poster?: Figure & { href: string } };
export type ImagingProject = Body & { id: string; title: string; meta: string };

const repo = (name: string) => `https://github.com/pr0ximaCent/${name}`;

export const imagingPapers: ImagingPaper[] = [
    {
        pubId: "rerank-rrg",
        figure: {
            src: rerankFigure,
            alt: "Rerank-RRG pipeline: phrase extraction, frozen encoders, candidate retrieval, cross-modal reranking and report generation",
        },
        problem:
            "A language model that writes a chest X-ray report can describe findings the image doesn't show. Retrieving phrases from real reports first helps, but nothing checks those phrases against the image.",
        approach:
            "A small reranker re-scores 50 retrieved phrases while looking at 196 patches of the X-ray, and a frozen language model writes the findings from the best ones. Phrases that compare with an earlier scan are removed, because one image can't support them.",
        result: "On 639 test studies from IU X-Ray, compared with the same pipeline without reranking: phrase F1 at top 3 rose from 0.085 to 0.146, ROUGE-L from 0.164 to 0.188, and reports with unsupported content fell from 66.7% to 38.0%. The trade-off is coverage: agreement with the real report on five key findings fell from 0.268 to 0.157.",
        links: [
            { label: "Code", href: repo("LLM-radiology-Report-Generation") },
            { label: "Poster (PDF)", href: "/rerank-rrg-poster.pdf" },
        ],
        poster: {
            src: posterPreview,
            alt: "Conference poster for Rerank-RRG, opens the PDF",
            href: "/rerank-rrg-poster.pdf",
        },
    },
    {
        pubId: "mravit-xai",
        figure: {
            src: mravitFigure,
            alt: "MRAViT-XAI architecture: a vision transformer followed by multi-resolution attention, cross-scale attention and a classification head",
        },
        example: {
            src: mravitExample,
            alt: "Two lung cancer tissue images, each next to a copy with the regions that supported the prediction in green",
            caption: "Lung tissue and LIME explanations. Green regions pushed the model towards its answer.",
        },
        problem:
            "In a tissue image, both the shape of single cells and their arrangement matter. A standard vision transformer cuts the image into patches of one size and has no built-in way to combine scales.",
        approach:
            "Two attention blocks on top of ViT-B/16 summarize the image at three scales, learn how much each should count, and let distant regions inform each other. LIME shows which regions drove each prediction.",
        result: "99.90% accuracy on 5,000 test images from LC25000 with a random split. The dataset holds altered copies of 1,250 original images, so a random split makes the test easier; the code includes a split that keeps the copies together.",
        links: [{ label: "Code", href: repo("MRAViT-XAI") }],
    },
    {
        pubId: "fakd-xai",
        figure: {
            src: fakdFigure,
            alt: "FAKD-XAI training: a ResNet-50 teacher guides a MobileNetV3 student through its outputs and its feature maps",
        },
        example: {
            src: fakdExample,
            alt: "A brain MRI slice with a glioma, and the regions that supported and opposed the prediction in green and red",
            caption:
                "A glioma and its LIME explanation. Green pushed towards the answer, red against. The green area only touches the tumor's edge, so a correct answer doesn't show that the model found the tumor.",
        },
        problem:
            "Networks that classify brain tumors well in MRI are often too large for the hardware a small clinic has, and they don't show what a decision was based on.",
        approach:
            "A MobileNetV3 with 4.2 million parameters learns from the labels and from a ResNet-50 more than five times its size, matching both its outputs and its inner feature maps. LIME shows which regions drove each prediction.",
        result: "99.47% accuracy on 1,311 test scans across glioma, meningioma, pituitary tumor and no tumor. The public dataset repeats some images: 103 of these scans, 96 of them healthy, also appear in its training folder.",
        links: [{ label: "Code", href: repo("FAKD-XAI") }],
    },
];

export const imagingProjects: ImagingProject[] = [
    {
        id: "skin-lesion-xai-check",
        title: "Is the heatmap looking at the lesion?",
        meta: "Independent project · Code complete, full experiment not run yet",
        figure: {
            src: skinFigure,
            alt: "A skin lesion photo, an expert's outline, and two heatmaps drawn over the lesion",
            caption: "Format example: these heatmaps come from a general photo model, before any training on skin images.",
        },
        problem:
            "A heatmap over a skin lesion looks convincing even when it means nothing. Lesions usually sit in the middle of the photo, so a blob drawn in the center would find most of them too.",
        approach:
            "Three checks a meaningless heatmap should fail: does it point at the lesion better than a center blob, does it fall apart when the model's weights are scrambled, and does the model's confidence match its accuracy?",
        links: [{ label: "Code", href: repo("skin-lesion-xai-check") }],
    },
    {
        id: "hippocampus-3d-segmentation",
        title: "Hippocampus segmentation in 3D MRI",
        meta: "Independent project · Code complete, full experiment not run yet",
        figure: {
            src: hippocampusFigure,
            alt: "An MRI slice, the expert's outline of the hippocampus, and the same labels as a 3D shape",
            caption:
                "An expert's labels, not model output. Data: Medical Segmentation Decathlon, CC BY-SA 4.0; image shared under the same license.",
        },
        problem:
            "The volume of the hippocampus matters because it shrinks in conditions such as Alzheimer's disease. One average overlap score can hide a few very bad scans, and a good score doesn't guarantee a correct volume.",
        approach:
            "A small 3D U-Net outlines the front and back parts. The evaluation always shows the worst scan next to the typical and best ones, and compares measured volume with the expert's, scan by scan.",
        links: [{ label: "Code", href: repo("hippocampus-3d-segmentation") }],
    },
];
