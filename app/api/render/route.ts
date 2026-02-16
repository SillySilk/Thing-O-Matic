// POST /api/render - Create a new render job
// GET /api/render - List all render jobs

import { NextRequest, NextResponse } from "next/server";
import {
  createRenderJob,
  getAllRenderJobs,
  getQueueStats,
  getQueuePosition,
  getEstimatedWaitTime,
} from "@/lib/services/renderQueue";
import {
  CreateRenderJobRequest,
  CreateRenderJobResponse,
  RenderJobListResponse,
  estimateRenderTime,
} from "@/lib/types/render";
import { VideoConfig } from "@/lib/types/video-config";

export async function POST(request: NextRequest): Promise<NextResponse<CreateRenderJobResponse>> {
  try {
    const body = await request.json();

    // Validate request
    if (!body.config) {
      return NextResponse.json(
        {
          success: false,
          error: "Missing required field: config",
        },
        { status: 400 }
      );
    }

    // Validate config has required fields
    const config = body.config as VideoConfig;
    if (!config.format?.aspectRatio || !config.timing) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid config: missing format or timing",
        },
        { status: 400 }
      );
    }

    const renderRequest: CreateRenderJobRequest = {
      config: body.config,
      options: body.options || {},
      name: body.name,
    };

    // Create the render job
    const job = createRenderJob(renderRequest);

    // Calculate estimated time
    const estimatedTime = estimateRenderTime(job.durationInFrames, job.options);
    const queuePosition = getQueuePosition(job.id);
    const waitTime = getEstimatedWaitTime(job.id);

    return NextResponse.json({
      success: true,
      jobId: job.id,
      estimatedTime: estimatedTime + waitTime,
      queuePosition,
    });
  } catch (error) {
    console.error("Error creating render job:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Failed to create render job",
      },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest): Promise<NextResponse<RenderJobListResponse>> {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const limit = parseInt(searchParams.get("limit") || "50", 10);
    const offset = parseInt(searchParams.get("offset") || "0", 10);

    let jobs = getAllRenderJobs();

    // Filter by status if provided
    if (status) {
      jobs = jobs.filter((job) => job.status === status);
    }

    // Paginate
    const totalCount = jobs.length;
    jobs = jobs.slice(offset, offset + limit);

    // Get queue stats for the response
    const stats = getQueueStats();

    return NextResponse.json({
      success: true,
      jobs,
      total: totalCount,
      queueStats: stats,
    });
  } catch (error) {
    console.error("Error listing render jobs:", error);
    return NextResponse.json(
      {
        success: false,
        jobs: [],
        total: 0,
        error: error instanceof Error ? error.message : "Failed to list render jobs",
      },
      { status: 500 }
    );
  }
}
