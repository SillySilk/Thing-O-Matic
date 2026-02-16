// POST /api/render/config - Generate a downloadable config file
// This endpoint creates a JSON config that can be used with remotion CLI

import { NextRequest, NextResponse } from "next/server";
import { VideoConfig, ASPECT_RATIOS } from "@/lib/types/video-config";
import { calculateTotalDuration } from "@/lib/utils/timing";

interface ConfigExportRequest {
  config: VideoConfig;
  name?: string;
}

interface ConfigExportData {
  version: string;
  exportedAt: string;
  name: string;
  composition: {
    id: string;
    width: number;
    height: number;
    fps: number;
    durationInFrames: number;
  };
  props: {
    config: VideoConfig;
  };
  renderCommand: string;
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const body = (await request.json()) as ConfigExportRequest;

    if (!body.config) {
      return NextResponse.json(
        {
          success: false,
          error: "Missing required field: config",
        },
        { status: 400 }
      );
    }

    const config = body.config;
    const aspectRatioConfig = ASPECT_RATIOS[config.format.aspectRatio];
    const durationInFrames = calculateTotalDuration(config);

    const exportData: ConfigExportData = {
      version: "1.0.0",
      exportedAt: new Date().toISOString(),
      name: body.name || "Video Ad Export",
      composition: {
        id: "VideoAd",
        width: aspectRatioConfig.width,
        height: aspectRatioConfig.height,
        fps: 30,
        durationInFrames,
      },
      props: {
        config,
      },
      renderCommand: `npx remotion render src/index.ts VideoAd output.mp4 --props='${JSON.stringify({ config }).replace(/'/g, "\\'")}'`,
    };

    // Return as downloadable JSON
    const jsonString = JSON.stringify(exportData, null, 2);

    return new NextResponse(jsonString, {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Content-Disposition": `attachment; filename="video-config-${Date.now()}.json"`,
      },
    });
  } catch (error) {
    console.error("Error exporting config:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Failed to export config",
      },
      { status: 500 }
    );
  }
}

// GET endpoint for config schema/documentation
export async function GET(): Promise<NextResponse> {
  return NextResponse.json({
    title: "Video Ad Config Export",
    description: "Export your video configuration for use with Remotion CLI",
    usage: {
      export: "POST /api/render/config with { config: VideoConfig }",
      render: "Use the generated renderCommand to render locally",
    },
    exampleRequest: {
      config: "Your VideoConfig object",
      name: "Optional name for the export",
    },
  });
}
