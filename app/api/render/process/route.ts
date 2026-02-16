// POST /api/render/process - Process the next render job in the queue
// This endpoint simulates render processing for the MVP
// In production, this would be handled by a background worker with actual Remotion rendering

import { NextRequest, NextResponse } from "next/server";
import {
  getNextQueuedJob,
  updateJobStatus,
  updateJobProgress,
  failJob,
  isProcessing,
} from "@/lib/services/renderQueue";

// Simulated render processing
// In production, replace with actual Remotion render call
async function simulateRender(
  jobId: string,
  onProgress: (progress: number, frame: number) => void
): Promise<{ outputUrl: string; outputSize: number }> {
  const totalSteps = 20;

  for (let i = 1; i <= totalSteps; i++) {
    // Simulate processing time
    await new Promise((resolve) => setTimeout(resolve, 500));

    const progress = Math.round((i / totalSteps) * 100);
    const frame = Math.round((i / totalSteps) * 450); // Approximate frame
    onProgress(progress, frame);
  }

  // Return mock output
  return {
    outputUrl: `/api/render/output/mock-video-${jobId}.mp4`,
    outputSize: 5 * 1024 * 1024, // 5MB mock
  };
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    // Check if already processing
    if (isProcessing()) {
      return NextResponse.json({
        success: false,
        error: "A render job is already being processed",
      });
    }

    // Get next job from queue
    const job = getNextQueuedJob();
    if (!job) {
      return NextResponse.json({
        success: false,
        message: "No jobs in queue",
      });
    }

    // Start processing
    updateJobStatus(job.id, "processing");

    try {
      // Update to rendering status
      updateJobStatus(job.id, "rendering");

      // Process the render
      const result = await simulateRender(job.id, (progress, frame) => {
        updateJobProgress(job.id, progress, frame);
      });

      // Update to encoding status (brief)
      updateJobStatus(job.id, "encoding");
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Complete the job
      updateJobStatus(job.id, "completed", {
        outputUrl: result.outputUrl,
        outputSize: result.outputSize,
      });

      return NextResponse.json({
        success: true,
        jobId: job.id,
        outputUrl: result.outputUrl,
        message: "Render completed successfully",
      });
    } catch (renderError) {
      // Mark job as failed
      failJob(
        job.id,
        renderError instanceof Error ? renderError.message : "Render failed",
        renderError instanceof Error ? renderError.stack : undefined
      );

      return NextResponse.json(
        {
          success: false,
          jobId: job.id,
          error: "Render failed",
        },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Error processing render:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Failed to process render",
      },
      { status: 500 }
    );
  }
}

// GET endpoint to check processing status
export async function GET(): Promise<NextResponse> {
  return NextResponse.json({
    isProcessing: isProcessing(),
  });
}
