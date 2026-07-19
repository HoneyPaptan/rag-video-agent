import {z} from "zod";

export const ChunkSchema = z.object({
    id: z.uuid(),
    videoId: z.uuid(),
    startTime: z.number().nonnegative(),
    endTime: z.number().nonnegative(),
    text: z.string().min(1),
    source: z.enum(["transcript", "ocr"]),
});
export type Chunk = z.infer<typeof ChunkSchema> 

export const OcrFrameSchema = z.object({
    id: z.uuid(),
    text: z.string().nonempty(),
    frameTimestamp: z.number().nonnegative(),
});
export type Ocr = z.infer<typeof OcrFrameSchema>


export const VideoSchema = z.object({
    id: z.uuid(),
    filename: z.string().min(1),
    status: z.enum(["uploaded", "processing",  "complete", "error"]),
    durationSeconds: z.number().nonnegative().optional(), // it is optional becuase it will be unknown until processed
});

export type Video = z.infer<typeof VideoSchema>

export const ProcessVideoJobSchema = z.object({
    videoId: z.uuid(),
})

export type VideoJob = z.infer<typeof ProcessVideoJobSchema>

export const QueryRequestSchema = z.object({
    question: z.string().nonempty(),
});

export type QueryRequest = z.infer<typeof QueryRequestSchema>

export const QueryResponseSchema = z.object({
    answer: z.string().nonempty(),
    citations: z.array(ChunkSchema),
});

export type QueryResponse = z.infer<typeof QueryResponseSchema>
