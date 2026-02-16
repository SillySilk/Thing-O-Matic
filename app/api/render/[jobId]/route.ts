// GET /api/render/[jobId] - Get render job status
// DELETE /api/render/[jobId] - Cancel or delete a render job

import { NextRequest, NextResponse } from "next/server";
import {
  getRenderJob,
  cancelJob,
  deleteJob,
  getQueuePosition,
  getEstimatedWaitTime,
} from "@/lib/services/renderQueue";
import { RenderJobStatusResponse } from "@/lib/types/render";

interface RouteParams {
  params: Promise<{ jobId: string }>;
}

export async function GET(
  request: NextRequest,
  { params }: RouteParams
): Promise<NextResponse<RenderJobStatusResponse>> {
  try {
    const { jobId } = await params;

    const job = getRenderJob(jobId);
    if (!job) {
      return NextResponse.json(
        {
          success: false,
          error: "Job not found",
        },
        { status: 404 }
      );
    }

    // Add queue info for queued jobs
    const queuePosition = getQueuePosition(jobId);
    const estimatedWaitTime = getEstimatedWaitTime(jobId);

    return NextResponse.json({
      success: true,
      job: {
        ...job,
        // Add computed fields
        queuePosition: queuePosition > 0 ? queuePosition : undefined,
        estimatedWaitTime: estimatedWaitTime > 0 ? estimatedWaitTime : undefined,
      } as typeof job & { queuePosition?: number; estimatedWaitTime?: number },
    });
  } catch (error) {
    console.error("Error getting render job:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Failed to get render job",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: RouteParams
): Promise<NextResponse<{ success: boolean; error?: string }>> {
  try {
    const { jobId } = await params;
    const { searchParams } = new URL(request.url);
    const action = searchParams.get("action") || "delete";

    const job = getRenderJob(jobId);
    if (!job) {
      return NextResponse.json(
        {
          success: false,
          error: "Job not found",
        },
        { status: 404 }
      );
    }

    if (action === "cancel") {
      const cancelled = cancelJob(jobId);
      if (!cancelled) {
        return NextResponse.json(
          {
            success: false,
            error: "Cannot cancel this job (already completed or failed)",
          },
          { status: 400 }
        );
      }
      return NextResponse.json({ success: true });
    }

    // Default action: delete
    const deleted = deleteJob(jobId);
    if (!deleted) {
      return NextResponse.json(
        {
          success: false,
          error: "Cannot delete active job. Cancel it first.",
        },
        { status: 400 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting render job:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Failed to delete render job",
      },
      { status: 500 }
    );
  }
}
