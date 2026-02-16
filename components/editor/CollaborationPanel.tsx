'use client';

import React, { useState } from "react";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { useCollaboration } from "@/lib/hooks/useCollaboration";
import { CollaboratorRole } from "@/lib/types/collaboration";

type PanelView = "projects" | "collaborate" | "history" | "settings";

export const CollaborationPanel: React.FC = () => {
  const {
    currentUser,
    setUser,
    projects,
    currentProject,
    isLoading,
    error,
    createNewProject,
    openProject,
    closeProject,
    deleteCurrentProject,
    collaborators,
    isConnected,
    inviteCollaborator,
    removeProjectCollaborator,
    versionHistory,
    createVersion,
    restoreToVersion,
    pendingInvitations,
    acceptProjectInvitation,
    declineProjectInvitation,
    exportProject,
    importProjectFromJson,
    refresh,
  } = useCollaboration();

  const [view, setView] = useState<PanelView>("projects");
  const [newProjectName, setNewProjectName] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<CollaboratorRole>("editor");
  const [importJson, setImportJson] = useState("");
  const [showImport, setShowImport] = useState(false);
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");

  // Setup user if not exists
  if (!currentUser && !isLoading) {
    return (
      <Card className="p-4">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Setup Your Profile</h3>
        <p className="text-xs text-gray-600 mb-4">
          Enter your name to start collaborating on projects.
        </p>
        <div className="space-y-3">
          <div>
            <label className="block text-xs text-gray-600 mb-1">Name *</label>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Your name"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-600 mb-1">Email (optional)</label>
            <input
              type="email"
              value={userEmail}
              onChange={(e) => setUserEmail(e.target.value)}
              placeholder="your@email.com"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
            />
          </div>
          <Button
            onClick={() => setUser(userName, userEmail || undefined)}
            disabled={!userName.trim()}
            variant="primary"
            className="w-full"
          >
            Continue
          </Button>
        </div>
      </Card>
    );
  }

  if (isLoading) {
    return (
      <Card className="p-4">
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-6 w-6 border-2 border-blue-500 border-t-transparent" />
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* User Info & Navigation */}
      <Card className="p-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-medium"
              style={{ backgroundColor: currentUser?.color || "#888" }}
            >
              {currentUser?.name?.[0]?.toUpperCase() || "?"}
            </div>
            <div>
              <div className="text-sm font-medium">{currentUser?.name}</div>
              {currentUser?.email && (
                <div className="text-xs text-gray-500">{currentUser.email}</div>
              )}
            </div>
          </div>
          {isConnected && (
            <span className="flex items-center gap-1 text-xs text-green-600">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Connected
            </span>
          )}
        </div>
      </Card>

      {/* Pending Invitations */}
      {pendingInvitations.length > 0 && (
        <Card className="p-3 bg-blue-50 border-blue-200">
          <h4 className="text-sm font-medium text-blue-900 mb-2">
            Pending Invitations ({pendingInvitations.length})
          </h4>
          <div className="space-y-2">
            {pendingInvitations.map((inv) => (
              <div key={inv.id} className="flex items-center justify-between text-sm">
                <div>
                  <span className="font-medium">{inv.projectName}</span>
                  <span className="text-gray-500 ml-1">({inv.role})</span>
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => acceptProjectInvitation(inv.id)}
                    className="px-2 py-1 text-xs bg-green-500 text-white rounded hover:bg-green-600"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => declineProjectInvitation(inv.id)}
                    className="px-2 py-1 text-xs bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
                  >
                    Decline
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* View Tabs */}
      <div className="flex gap-1 p-1 bg-gray-100 rounded-lg">
        {(["projects", "collaborate", "history", "settings"] as PanelView[]).map((v) => (
          <button
            key={v}
            onClick={() => setView(v)}
            className={`flex-1 px-2 py-1.5 text-xs font-medium rounded-md transition-colors capitalize ${
              view === v ? "bg-white text-gray-900 shadow-sm" : "text-gray-600 hover:text-gray-900"
            }`}
          >
            {v}
          </button>
        ))}
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Projects View */}
      {view === "projects" && (
        <div className="space-y-4">
          {/* Current Project */}
          {currentProject && (
            <Card className="p-3 bg-green-50 border-green-200">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-sm font-medium text-green-900">Current Project</h4>
                <button
                  onClick={closeProject}
                  className="text-xs text-green-700 hover:text-green-800"
                >
                  Close
                </button>
              </div>
              <div className="text-sm font-medium">{currentProject.name}</div>
              {currentProject.description && (
                <div className="text-xs text-gray-600 mt-1">{currentProject.description}</div>
              )}
              <div className="text-xs text-gray-500 mt-2">
                v{currentProject.version} • {collaborators.length} online
              </div>
            </Card>
          )}

          {/* Create New Project */}
          <Card className="p-3">
            <h4 className="text-sm font-medium mb-2">Create New Project</h4>
            <div className="flex gap-2">
              <input
                type="text"
                value={newProjectName}
                onChange={(e) => setNewProjectName(e.target.value)}
                placeholder="Project name"
                className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm"
              />
              <Button
                onClick={() => {
                  const project = createNewProject(newProjectName);
                  if (project) {
                    setNewProjectName("");
                    openProject(project.id);
                  }
                }}
                disabled={!newProjectName.trim()}
                variant="primary"
                className="whitespace-nowrap"
              >
                Create
              </Button>
            </div>
          </Card>

          {/* Project List */}
          <Card className="p-3">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-medium">My Projects</h4>
              <button onClick={refresh} className="text-xs text-blue-600 hover:text-blue-700">
                Refresh
              </button>
            </div>
            {projects.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-4">No projects yet</p>
            ) : (
              <div className="space-y-2 max-h-[200px] overflow-y-auto">
                {projects.map((project) => (
                  <div
                    key={project.id}
                    className={`p-2 border rounded-lg cursor-pointer transition-colors ${
                      currentProject?.id === project.id
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                    onClick={() => openProject(project.id)}
                  >
                    <div className="text-sm font-medium">{project.name}</div>
                    <div className="text-xs text-gray-500">
                      Updated {new Date(project.updatedAt).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* Import */}
          <Card className="p-3">
            <button
              onClick={() => setShowImport(!showImport)}
              className="text-sm text-blue-600 hover:text-blue-700"
            >
              {showImport ? "Cancel Import" : "Import Project"}
            </button>
            {showImport && (
              <div className="mt-3">
                <textarea
                  value={importJson}
                  onChange={(e) => setImportJson(e.target.value)}
                  placeholder="Paste project JSON here..."
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm h-24 font-mono"
                />
                <Button
                  onClick={() => {
                    const project = importProjectFromJson(importJson);
                    if (project) {
                      setImportJson("");
                      setShowImport(false);
                      openProject(project.id);
                    }
                  }}
                  disabled={!importJson.trim()}
                  variant="secondary"
                  className="mt-2 w-full"
                >
                  Import
                </Button>
              </div>
            )}
          </Card>
        </div>
      )}

      {/* Collaborate View */}
      {view === "collaborate" && (
        <div className="space-y-4">
          {!currentProject ? (
            <Card className="p-4">
              <p className="text-sm text-gray-500 text-center">
                Open a project to start collaborating
              </p>
            </Card>
          ) : (
            <>
              {/* Online Collaborators */}
              <Card className="p-3">
                <h4 className="text-sm font-medium mb-3">
                  Online ({collaborators.length})
                </h4>
                {collaborators.length === 0 ? (
                  <p className="text-xs text-gray-500">No one else is online</p>
                ) : (
                  <div className="space-y-2">
                    {collaborators.map((collab) => (
                      <div key={collab.sessionId} className="flex items-center gap-2">
                        <div
                          className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-medium"
                          style={{ backgroundColor: collab.user.color }}
                        >
                          {collab.user.name[0]?.toUpperCase()}
                        </div>
                        <div className="flex-1">
                          <div className="text-sm font-medium">{collab.user.name}</div>
                          <div className="text-xs text-gray-500">
                            {collab.isTyping ? "Typing..." : collab.activeTab}
                          </div>
                        </div>
                        <span className="w-2 h-2 bg-green-500 rounded-full" />
                      </div>
                    ))}
                  </div>
                )}
              </Card>

              {/* All Collaborators */}
              <Card className="p-3">
                <h4 className="text-sm font-medium mb-3">Team Members</h4>
                <div className="space-y-2 max-h-[150px] overflow-y-auto">
                  {currentProject.collaborators.map((collab) => (
                    <div key={collab.userId} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-medium"
                          style={{ backgroundColor: collab.user.color }}
                        >
                          {collab.user.name[0]?.toUpperCase()}
                        </div>
                        <span className="text-sm">{collab.user.name}</span>
                        <span className="text-xs text-gray-500 capitalize">({collab.role})</span>
                      </div>
                      {collab.role !== "owner" && currentProject.ownerId === currentUser?.id && (
                        <button
                          onClick={() => removeProjectCollaborator(collab.userId)}
                          className="text-xs text-red-600 hover:text-red-700"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </Card>

              {/* Invite */}
              <Card className="p-3">
                <h4 className="text-sm font-medium mb-3">Invite Collaborator</h4>
                <div className="space-y-2">
                  <input
                    type="email"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    placeholder="Email address"
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                  />
                  <div className="flex gap-2">
                    <select
                      value={inviteRole}
                      onChange={(e) => setInviteRole(e.target.value as CollaboratorRole)}
                      className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm"
                    >
                      <option value="editor">Editor</option>
                      <option value="viewer">Viewer</option>
                    </select>
                    <Button
                      onClick={() => {
                        inviteCollaborator(inviteEmail, inviteRole);
                        setInviteEmail("");
                      }}
                      disabled={!inviteEmail.trim()}
                      variant="primary"
                    >
                      Invite
                    </Button>
                  </div>
                </div>
              </Card>

              {/* Export */}
              <Card className="p-3">
                <h4 className="text-sm font-medium mb-2">Share Project</h4>
                <Button
                  onClick={() => {
                    const json = exportProject();
                    if (json) {
                      navigator.clipboard.writeText(json);
                      alert("Project JSON copied to clipboard!");
                    }
                  }}
                  variant="secondary"
                  className="w-full"
                >
                  Copy Project JSON
                </Button>
              </Card>
            </>
          )}
        </div>
      )}

      {/* History View */}
      {view === "history" && (
        <div className="space-y-4">
          {!currentProject ? (
            <Card className="p-4">
              <p className="text-sm text-gray-500 text-center">
                Open a project to view history
              </p>
            </Card>
          ) : (
            <>
              {/* Save Version */}
              <Card className="p-3">
                <Button
                  onClick={() => createVersion()}
                  variant="primary"
                  className="w-full"
                >
                  Save Current Version
                </Button>
              </Card>

              {/* Version List */}
              <Card className="p-3">
                <h4 className="text-sm font-medium mb-3">
                  Version History ({versionHistory.length})
                </h4>
                {versionHistory.length === 0 ? (
                  <p className="text-xs text-gray-500">No versions saved yet</p>
                ) : (
                  <div className="space-y-2 max-h-[300px] overflow-y-auto">
                    {[...versionHistory].reverse().map((version) => (
                      <div
                        key={version.id}
                        className="p-2 border border-gray-200 rounded-lg"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium">
                            v{version.version}
                          </span>
                          <span className={`text-xs px-1.5 py-0.5 rounded ${
                            version.isAutoSave
                              ? "bg-gray-100 text-gray-600"
                              : "bg-blue-100 text-blue-700"
                          }`}>
                            {version.isAutoSave ? "Auto" : "Manual"}
                          </span>
                        </div>
                        <div className="text-xs text-gray-500">
                          {new Date(version.createdAt).toLocaleString()}
                        </div>
                        {version.description && (
                          <div className="text-xs text-gray-600 mt-1">
                            {version.description}
                          </div>
                        )}
                        <button
                          onClick={() => restoreToVersion(version.id)}
                          className="text-xs text-blue-600 hover:text-blue-700 mt-2"
                        >
                          Restore this version
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            </>
          )}
        </div>
      )}

      {/* Settings View */}
      {view === "settings" && (
        <div className="space-y-4">
          {!currentProject ? (
            <Card className="p-4">
              <p className="text-sm text-gray-500 text-center">
                Open a project to view settings
              </p>
            </Card>
          ) : (
            <>
              {/* Project Info */}
              <Card className="p-3">
                <h4 className="text-sm font-medium mb-3">Project Details</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Name:</span>
                    <span>{currentProject.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Created:</span>
                    <span>{new Date(currentProject.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Version:</span>
                    <span>{currentProject.version}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Team:</span>
                    <span>{currentProject.collaborators.length} members</span>
                  </div>
                </div>
              </Card>

              {/* Danger Zone */}
              {currentProject.ownerId === currentUser?.id && (
                <Card className="p-3 border-red-200">
                  <h4 className="text-sm font-medium text-red-900 mb-3">Danger Zone</h4>
                  <Button
                    onClick={() => {
                      if (confirm("Are you sure you want to delete this project? This cannot be undone.")) {
                        deleteCurrentProject();
                      }
                    }}
                    variant="danger"
                    className="w-full"
                  >
                    Delete Project
                  </Button>
                </Card>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
};
