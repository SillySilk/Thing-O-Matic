'use client';

import React, { useState, useEffect, useCallback } from "react";
import { useVideoConfig } from "@/lib/context/VideoConfigContext";
import { downloadConfig } from "@/lib/storage";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ASPECT_RATIOS } from "@/lib/types/video-config";
import { calculateTotalDuration } from "@/lib/utils/timing";
import {
  RenderJob,
  RenderOptions,
  VideoQuality,
  OutputFormat,
  RENDER_QUALITY_CONFIGS,
  DEFAULT_RENDER_OPTIONS,
  formatFileSize,
  formatRenderTime,
  estimateRenderTime,
} from "@/lib/types/render";

type ExportMode = "cloud" | "local";

export const ExportTab: React.FC = () => {
  const { config } = useVideoConfig();
  const [mode, setMode] = useState<ExportMode>("cloud");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [renderJobs, setRenderJobs] = useState<RenderJob[]>([]);
  const [isLoadingJobs, setIsLoadingJobs] = useState(false);

  // Render options
  const [quality, setQuality] = useState<VideoQuality>("standard");
  const [format, setFormat] = useState<OutputFormat>("mp4");
  const [jobName, setJobName] = useState("");

  const aspectRatioConfig = ASPECT_RATIOS[config.format.aspectRatio];
  const totalDuration = calculateTotalDuration(config);
  const estimatedTime = estimateRenderTime(totalDuration, { ...DEFAULT_RENDER_OPTIONS, quality, format });

  // Fetch render jobs
  const fetchRenderJobs = useCallback(async () => {
    setIsLoadingJobs(true);
    try {
      const response = await fetch("/api/render");
      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setRenderJobs(data.jobs);
        }
      }
    } catch (error) {
      console.error("Failed to fetch render jobs:", error);
    } finally {
      setIsLoadingJobs(false);
    }
  }, []);

  // Load jobs on mount and poll for updates
  useEffect(() => {
    fetchRenderJobs();

    // Poll every 5 seconds if there are active jobs
    const interval = setInterval(() => {
      const hasActiveJobs = renderJobs.some(
        (job) => job.status === "queued" || job.status === "processing" || job.status === "rendering"
      );
      if (hasActiveJobs) {
        fetchRenderJobs();
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [fetchRenderJobs, renderJobs]);

  const handleDownloadConfig = () => {
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    downloadConfig(config, `video-config-${timestamp}.json`);
  };

  const handleSubmitRender = async () => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const options: Partial<RenderOptions> = {
        quality,
        format,
      };

      const response = await fetch("/api/render", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          config,
          options,
          name: jobName || undefined,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setJobName("");
        await fetchRenderJobs();
        // Start processing (in real app, this would be handled by a worker)
        fetch("/api/render/process", { method: "POST" }).catch(console.error);
      } else {
        setSubmitError(data.error || "Failed to submit render job");
      }
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Failed to submit render job");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancelJob = async (jobId: string) => {
    try {
      await fetch(`/api/render/${jobId}?action=cancel`, { method: "DELETE" });
      await fetchRenderJobs();
    } catch (error) {
      console.error("Failed to cancel job:", error);
    }
  };

  const handleDeleteJob = async (jobId: string) => {
    try {
      await fetch(`/api/render/${jobId}`, { method: "DELETE" });
      await fetchRenderJobs();
    } catch (error) {
      console.error("Failed to delete job:", error);
    }
  };

  const getStatusColor = (status: RenderJob["status"]) => {
    switch (status) {
      case "queued":
        return "bg-yellow-100 text-yellow-800";
      case "processing":
      case "rendering":
        return "bg-blue-100 text-blue-800";
      case "encoding":
        return "bg-purple-100 text-purple-800";
      case "completed":
        return "bg-green-100 text-green-800";
      case "failed":
        return "bg-red-100 text-red-800";
      case "cancelled":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-6">
      {/* Mode Toggle */}
      <div className="flex gap-2 p-1 bg-gray-100 rounded-lg">
        <button
          onClick={() => setMode("cloud")}
          className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
            mode === "cloud" ? "bg-white text-gray-900 shadow-sm" : "text-gray-600 hover:text-gray-900"
          }`}
        >
          Cloud Render
        </button>
        <button
          onClick={() => setMode("local")}
          className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
            mode === "local" ? "bg-white text-gray-900 shadow-sm" : "text-gray-600 hover:text-gray-900"
          }`}
        >
          Local Export
        </button>
      </div>

      {mode === "cloud" ? (
        <>
          {/* Cloud Render Options */}
          <Card className="p-4">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Render Settings</h3>

            {/* Job Name */}
            <div className="mb-4">
              <label className="block text-xs text-gray-600 mb-1">Export Name (optional)</label>
              <input
                type="text"
                value={jobName}
                onChange={(e) => setJobName(e.target.value)}
                placeholder="My Video Ad"
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Quality Selection */}
            <div className="mb-4">
              <label className="block text-xs text-gray-600 mb-2">Quality</label>
              <div className="grid grid-cols-2 gap-2">
                {(Object.keys(RENDER_QUALITY_CONFIGS) as VideoQuality[]).map((q) => {
                  const qConfig = RENDER_QUALITY_CONFIGS[q];
                  return (
                    <button
                      key={q}
                      onClick={() => setQuality(q)}
                      className={`px-3 py-2 text-left rounded-lg border transition-colors ${
                        quality === q
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="text-sm font-medium">{qConfig.label}</div>
                      <div className="text-xs text-gray-500">{qConfig.description}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Format Selection */}
            <div className="mb-4">
              <label className="block text-xs text-gray-600 mb-2">Format</label>
              <div className="flex gap-2">
                {(["mp4", "webm", "gif"] as OutputFormat[]).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFormat(f)}
                    className={`px-4 py-2 text-sm font-medium rounded-lg border transition-colors ${
                      format === f
                        ? "border-blue-500 bg-blue-50 text-blue-700"
                        : "border-gray-200 text-gray-600 hover:border-gray-300"
                    }`}
                  >
                    {f.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Estimated Time */}
            <div className="p-3 bg-gray-50 rounded-lg mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Estimated render time:</span>
                <span className="font-medium">{formatRenderTime(estimatedTime)}</span>
              </div>
            </div>

            {/* Submit Button */}
            {submitError && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700 mb-4">
                {submitError}
              </div>
            )}
            <Button onClick={handleSubmitRender} disabled={isSubmitting} variant="primary" className="w-full">
              {isSubmitting ? "Submitting..." : "Start Render"}
            </Button>
          </Card>

          {/* Render History */}
          <Card className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-900">Render History</h3>
              <button
                onClick={fetchRenderJobs}
                disabled={isLoadingJobs}
                className="text-xs text-blue-600 hover:text-blue-700"
              >
                {isLoadingJobs ? "Refreshing..." : "Refresh"}
              </button>
            </div>

            {renderJobs.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-4">No render jobs yet</p>
            ) : (
              <div className="space-y-3 max-h-[300px] overflow-y-auto">
                {renderJobs.map((job) => (
                  <div key={job.id} className="p-3 border border-gray-200 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="font-medium text-sm">{job.name || "Untitled"}</div>
                        <div className="text-xs text-gray-500">
                          {new Date(job.createdAt).toLocaleString()}
                        </div>
                      </div>
                      <span
                        className={`px-2 py-0.5 text-xs font-medium rounded-full ${getStatusColor(
                          job.status
                        )}`}
                      >
                        {job.status}
                      </span>
                    </div>

                    {/* Progress bar for active jobs */}
                    {(job.status === "processing" ||
                      job.status === "rendering" ||
                      job.status === "encoding") && (
                      <div className="mb-2">
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-blue-500 transition-all duration-300"
                            style={{ width: `${job.progress}%` }}
                          />
                        </div>
                        <div className="text-xs text-gray-500 mt-1">{job.progress}% complete</div>
                      </div>
                    )}

                    {/* Job details */}
                    <div className="text-xs text-gray-600 space-y-1">
                      <div>
                        {job.width}×{job.height} • {job.options.format?.toUpperCase() || "MP4"} •{" "}
                        {job.options.quality || "standard"}
                      </div>
                      {job.outputSize && <div>Size: {formatFileSize(job.outputSize)}</div>}
                      {job.renderTime && <div>Render time: {formatRenderTime(job.renderTime)}</div>}
                      {job.error && <div className="text-red-600">Error: {job.error}</div>}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 mt-3">
                      {job.status === "completed" && job.outputUrl && (
                        <a
                          href={job.outputUrl}
                          download
                          className="px-3 py-1 text-xs font-medium text-white bg-green-600 rounded hover:bg-green-700"
                        >
                          Download
                        </a>
                      )}
                      {(job.status === "queued" ||
                        job.status === "processing" ||
                        job.status === "rendering") && (
                        <button
                          onClick={() => handleCancelJob(job.id)}
                          className="px-3 py-1 text-xs font-medium text-red-600 hover:text-red-700"
                        >
                          Cancel
                        </button>
                      )}
                      {(job.status === "completed" ||
                        job.status === "failed" ||
                        job.status === "cancelled") && (
                        <button
                          onClick={() => handleDeleteJob(job.id)}
                          className="px-3 py-1 text-xs font-medium text-gray-600 hover:text-gray-700"
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </>
      ) : (
        <>
          {/* Local Export */}
          <Card className="p-4">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Export Configuration</h3>
            <p className="text-sm text-gray-600 mb-4">
              Download your video configuration as a JSON file. You can use this file with the Remotion
              CLI to render your video locally.
            </p>
            <Button onClick={handleDownloadConfig} variant="primary">
              Download Config JSON
            </Button>
          </Card>

          <Card className="p-4">
            <h4 className="font-semibold text-gray-900 mb-2">How to Render Locally</h4>
            <ol className="text-sm text-gray-600 space-y-2 list-decimal list-inside">
              <li>Download your configuration file using the button above</li>
              <li>
                Make sure you have Node.js and npm installed
              </li>
              <li>
                Run the following command in your terminal:
                <pre className="mt-2 p-2 bg-gray-900 text-green-400 rounded text-xs overflow-x-auto">
                  npx remotion render src/index.ts VideoAd output.mp4
                </pre>
              </li>
              <li>
                Your video will be rendered as <code className="bg-gray-200 px-1 rounded">output.mp4</code>
              </li>
            </ol>
          </Card>
        </>
      )}

      {/* Video Specifications */}
      <Card className="p-4 bg-blue-50 border-blue-200">
        <h4 className="font-semibold text-blue-900 mb-2">Video Specifications</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>
            • Aspect Ratio: {aspectRatioConfig.ratio} ({aspectRatioConfig.label})
          </li>
          <li>
            • Resolution: {aspectRatioConfig.width}×{aspectRatioConfig.height}
          </li>
          <li>• Frame Rate: 30fps</li>
          <li>
            • Duration: {(totalDuration / 30).toFixed(1)} seconds ({totalDuration} frames)
          </li>
          <li>• Format: {format.toUpperCase()}</li>
          <li>
            • Enabled Scenes:{" "}
            {
              [config.timing.scene1Enabled, config.timing.scene2Enabled, config.timing.scene3Enabled].filter(
                Boolean
              ).length
            }
            /3
          </li>
        </ul>
      </Card>
    </div>
  );
};
