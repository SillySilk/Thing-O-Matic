'use client';

import React, { useState, useEffect } from "react";
import { useVideoConfig } from "@/lib/context/VideoConfigContext";
import { templates } from "@/lib/templates";
import { COLOR_PALETTES } from "@/lib/palettes/colorPalettes";

type WizardStep = "welcome" | "template" | "text" | "colors" | "complete";

interface WizardOnboardingProps {
  onComplete: () => void;
  onSkip: () => void;
}

export const WizardOnboarding: React.FC<WizardOnboardingProps> = ({
  onComplete,
  onSkip,
}) => {
  const { loadTemplate } = useVideoConfig();
  const [step, setStep] = useState<WizardStep>("welcome");
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);

  const steps: { id: WizardStep; title: string }[] = [
    { id: "welcome", title: "Welcome" },
    { id: "template", title: "Style" },
    { id: "text", title: "Text" },
    { id: "colors", title: "Colors" },
    { id: "complete", title: "Done" },
  ];

  const currentStepIndex = steps.findIndex((s) => s.id === step);

  const goNext = () => {
    const nextIndex = currentStepIndex + 1;
    if (nextIndex < steps.length) {
      setStep(steps[nextIndex].id);
    }
  };

  const goBack = () => {
    const prevIndex = currentStepIndex - 1;
    if (prevIndex >= 0) {
      setStep(steps[prevIndex].id);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
        {/* Progress Bar */}
        <div className="bg-gray-100 px-6 py-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">
              Step {currentStepIndex + 1} of {steps.length}
            </span>
            <button
              onClick={onSkip}
              className="text-sm text-gray-400 hover:text-gray-600"
            >
              Skip tutorial
            </button>
          </div>
          <div className="flex gap-1">
            {steps.map((s, i) => (
              <div
                key={s.id}
                className={`flex-1 h-1.5 rounded-full transition-colors ${
                  i <= currentStepIndex ? "bg-blue-500" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {step === "welcome" && (
            <WelcomeStep onNext={goNext} onSkip={onSkip} />
          )}
          {step === "template" && (
            <TemplateStep
              selectedTemplate={selectedTemplate}
              onSelect={(id) => {
                setSelectedTemplate(id);
                const template = templates.find((t) => t.id === id);
                if (template) {
                  loadTemplate(template.config);
                }
              }}
            />
          )}
          {step === "text" && <TextStep />}
          {step === "colors" && <ColorsStep />}
          {step === "complete" && <CompleteStep onComplete={onComplete} />}
        </div>

        {/* Navigation */}
        {step !== "welcome" && step !== "complete" && (
          <div className="border-t border-gray-200 px-6 py-4 flex justify-between">
            <button
              onClick={goBack}
              className="px-4 py-2 text-gray-600 hover:text-gray-900"
            >
              Back
            </button>
            <button
              onClick={goNext}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              {step === "colors" ? "Finish" : "Continue"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// Welcome Step
const WelcomeStep: React.FC<{ onNext: () => void; onSkip: () => void }> = ({
  onNext,
  onSkip,
}) => (
  <div className="text-center py-8">
    <div className="text-6xl mb-6">
      <span role="img" aria-label="video">🎬</span>
    </div>
    <h2 className="text-2xl font-bold text-gray-900 mb-4">
      Welcome to Video Ad Generator
    </h2>
    <p className="text-gray-600 mb-8 max-w-md mx-auto">
      Create stunning video advertisements in minutes. Let's walk through the
      basics to get you started.
    </p>
    <div className="flex flex-col gap-3 max-w-xs mx-auto">
      <button
        onClick={onNext}
        className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700"
      >
        Start Quick Setup
      </button>
      <button
        onClick={onSkip}
        className="px-6 py-3 text-gray-500 hover:text-gray-700"
      >
        I'll explore on my own
      </button>
    </div>
  </div>
);

// Template Step
const TemplateStep: React.FC<{
  selectedTemplate: string | null;
  onSelect: (id: string) => void;
}> = ({ selectedTemplate, onSelect }) => {
  const popularTemplates = templates.slice(0, 6);

  return (
    <div>
      <h2 className="text-xl font-bold text-gray-900 mb-2">
        Choose Your Style
      </h2>
      <p className="text-gray-600 mb-6">
        Select a template that matches your vibe. Don't worry, you can change
        everything later!
      </p>
      <div className="grid grid-cols-2 gap-3">
        {popularTemplates.map((template) => (
          <button
            key={template.id}
            onClick={() => onSelect(template.id)}
            className={`text-left p-4 rounded-xl border-2 transition-all ${
              selectedTemplate === template.id
                ? "border-blue-500 bg-blue-50"
                : "border-gray-200 hover:border-gray-300"
            }`}
          >
            <div className="flex gap-1 mb-2">
              <div
                className="w-6 h-6 rounded"
                style={{ backgroundColor: template.config.colors.primaryBlue }}
              />
              <div
                className="w-6 h-6 rounded"
                style={{ backgroundColor: template.config.colors.accentGold }}
              />
              <div
                className="w-6 h-6 rounded"
                style={{ backgroundColor: template.config.colors.backgroundDark }}
              />
            </div>
            <h3 className="font-semibold text-gray-900">{template.name}</h3>
            <p className="text-xs text-gray-500 line-clamp-2">
              {template.description}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
};

// Text Step
const TextStep: React.FC = () => {
  const { config, updateText } = useVideoConfig();

  return (
    <div>
      <h2 className="text-xl font-bold text-gray-900 mb-2">
        Customize Your Message
      </h2>
      <p className="text-gray-600 mb-6">
        Add your headline, brand name, and tagline.
      </p>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Headline (Scene 1)
          </label>
          <input
            type="text"
            value={config.text.headline}
            onChange={(e) => updateText({ headline: e.target.value })}
            placeholder="Grab attention!"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Brand Name
          </label>
          <input
            type="text"
            value={config.text.brandName}
            onChange={(e) => updateText({ brandName: e.target.value })}
            placeholder="Your Brand"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Tagline
          </label>
          <input
            type="text"
            value={config.text.tagline}
            onChange={(e) => updateText({ tagline: e.target.value })}
            placeholder="Your catchy tagline"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>
    </div>
  );
};

// Colors Step
const ColorsStep: React.FC = () => {
  const { updateColors } = useVideoConfig();
  const suggestedPalettes = COLOR_PALETTES.slice(0, 8);

  const applyPalette = (palette: typeof COLOR_PALETTES[0]) => {
    updateColors(palette.colors);
  };

  return (
    <div>
      <h2 className="text-xl font-bold text-gray-900 mb-2">
        Pick Your Colors
      </h2>
      <p className="text-gray-600 mb-6">
        Choose a color palette that represents your brand.
      </p>
      <div className="grid grid-cols-4 gap-3">
        {suggestedPalettes.map((palette) => (
          <button
            key={palette.id}
            onClick={() => applyPalette(palette)}
            className="p-3 rounded-xl border-2 border-gray-200 hover:border-blue-400 transition-all"
          >
            <div className="flex gap-0.5 mb-2 justify-center">
              {palette.preview.slice(0, 3).map((color, i) => (
                <div
                  key={i}
                  className="w-5 h-5 rounded-full"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
            <p className="text-xs font-medium text-gray-600 text-center truncate">
              {palette.name}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
};

// Complete Step
const CompleteStep: React.FC<{ onComplete: () => void }> = ({ onComplete }) => (
  <div className="text-center py-8">
    <div className="text-6xl mb-6">
      <span role="img" aria-label="celebration">🎉</span>
    </div>
    <h2 className="text-2xl font-bold text-gray-900 mb-4">You're All Set!</h2>
    <p className="text-gray-600 mb-8 max-w-md mx-auto">
      Your video is ready to preview. You can continue customizing using the
      panels on the right, or export your video when you're happy with it.
    </p>
    <div className="space-y-3">
      <p className="text-sm text-gray-500 mb-2">Quick tips:</p>
      <div className="flex gap-2 justify-center flex-wrap">
        <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-600">
          Ctrl+Z to undo
        </span>
        <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-600">
          Use templates for quick styles
        </span>
        <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-600">
          Export in the Export tab
        </span>
      </div>
    </div>
    <button
      onClick={onComplete}
      className="mt-8 px-8 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700"
    >
      Start Creating
    </button>
  </div>
);

// Hook to manage wizard visibility
export function useWizardOnboarding() {
  const [showWizard, setShowWizard] = useState(false);
  const STORAGE_KEY = "video-ad-generator-onboarding-complete";

  useEffect(() => {
    // Check if user has completed onboarding before
    const completed = localStorage.getItem(STORAGE_KEY);
    if (!completed) {
      setShowWizard(true);
    }
  }, []);

  const completeOnboarding = () => {
    localStorage.setItem(STORAGE_KEY, "true");
    setShowWizard(false);
  };

  const skipOnboarding = () => {
    localStorage.setItem(STORAGE_KEY, "true");
    setShowWizard(false);
  };

  const resetOnboarding = () => {
    localStorage.removeItem(STORAGE_KEY);
    setShowWizard(true);
  };

  return {
    showWizard,
    completeOnboarding,
    skipOnboarding,
    resetOnboarding,
  };
}
