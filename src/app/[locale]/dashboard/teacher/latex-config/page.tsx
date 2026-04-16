"use client";

import type { LatexConfigFormatted } from "@/actions/server/latex/getLatexConfigFormatted";
import { useEffect, useState } from "react";
import { FiTrash2 } from "react-icons/fi";
import { IoMdAdd } from "react-icons/io";
import { addLatexRule, deleteLatexRuleById } from "@/actions/server/latex";
import { getLatexConfigFormatted } from "@/actions/server/latex/getLatexConfigFormatted";
import { Sidebar } from "@/components/layout/sidebar";
import { useHeaderHeight } from "@/hooks";
import { showError } from "@/utils";

type ConfigSection =
  | "ENVIRONMENTS_TO_REMOVE"
  | "COMMANDS_TO_REMOVE"
  | "MATH_COMMANDS"
  | "COMMAND_REPLACEMENTS";

function LatexConfigEditor() {
  const height = useHeaderHeight();
  const [config, setConfig] = useState<LatexConfigFormatted | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<ConfigSection>(
    "ENVIRONMENTS_TO_REMOVE"
  );

  const [newItem, setNewItem] = useState("");
  const [replacementKey, setReplacementKey] = useState("");
  const [replacementValue, setReplacementValue] = useState("");

  useEffect(() => {
    fetchConfig();
  }, []);

  async function fetchConfig() {
    setLoading(true);
    const result = await getLatexConfigFormatted();
    if (result) {
      setConfig(result as any);
    } else {
      showError("Failed to load configuration");
    }
    setLoading(false);
  }

  async function handleAddItem(section: ConfigSection) {
    const res = await addLatexRule(section, {
      pattern: newItem,
      replacement: "",
      description: "",
      notes: "",
      priority: 0,
    });
    if (res) {
      const result = await getLatexConfigFormatted();
      if (result) {
        setConfig(result as any);
        setNewItem("");
      }
    } else {
      showError("Failed to add item");
    }
  }

  async function handleRemoveItem(section: ConfigSection, item: string) {
    const res = await deleteLatexRuleById(item);
    if (res) {
      const result = await getLatexConfigFormatted();
      if (result) {
        setConfig(result as any);
      }
    } else {
      showError("Failed to remove item");
    }
  }

  async function handleAddReplacement() {
    if (!replacementKey.trim() || !replacementValue.trim()) {
      return;
    }

    const res = await addLatexRule("COMMAND_REPLACEMENTS", {
      pattern: replacementKey,
      replacement: replacementValue,
      description: "",
    });
    if (res) {
      const result = await getLatexConfigFormatted();
      if (result) {
        setConfig(result as any);
        setReplacementKey("");
        setReplacementValue("");
      }
    } else {
      showError("Failed to add replacement");
    }
  }

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <p>Loading configuration...</p>
      </div>
    );
  }

  if (!config) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <p>Failed to load configuration</p>
      </div>
    );
  }

  const tabs = [
    { key: "ENVIRONMENTS_TO_REMOVE" as const, label: "Environments to Remove" },
    { key: "COMMANDS_TO_REMOVE" as const, label: "Commands to Remove" },
    { key: "MATH_COMMANDS" as const, label: "Math Commands" },
  ];

  return (
    <div className="flex w-full" style={{ paddingTop: `${height}px` }}>
      <Sidebar />
      <div className="flex w-full flex-col items-center">
        <div className="w-11/12 px-10 pb-8">
          <div className="flex gap-4 border-b border-gray-300 pb-2">
            {tabs.map(tab => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-2 font-medium transition-colors ${
                  activeTab === tab.key
                    ? "border-b-2 border-amberGold text-amberGold"
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                {tab.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setActiveTab("ENVIRONMENTS_TO_REMOVE")}
              className={`px-4 py-2 font-medium transition-colors ${
                activeTab === "ENVIRONMENTS_TO_REMOVE"
                  ? ""
                  : "text-gray-600 hover:text-gray-800"
              }`}
              style={{ display: "none" }}
            >
              Command Replacements
            </button>
          </div>

          <div className="mt-6">
            <div className="mb-6 rounded-lg bg-gray-50 p-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newItem}
                  onChange={e => setNewItem(e.target.value)}
                  placeholder={`Add new ${tabs
                    .find(t => t.key === activeTab)
                    // eslint-disable-next-line antfu/consistent-chaining
                    ?.label.toLowerCase()
                    .slice(0, -1)}...`}
                  className="flex-1 rounded-lg border border-gray-300 px-4 py-2 focus:border-amberGold focus:outline-none focus:ring-1 focus:ring-amberGold"
                  onKeyPress={e =>
                    e.key === "Enter" && handleAddItem(activeTab)}
                />
                <button
                  type="button"
                  onClick={() => handleAddItem(activeTab)}
                  className="flex items-center gap-2 rounded-lg bg-amberGold px-4 py-2 font-semibold text-black hover:brightness-110"
                >
                  <IoMdAdd size={20} />
                  Add
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
              {Array.from(config[activeTab]).map(item => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-lg border border-gray-300 bg-white px-4 py-3 shadow-sm"
                >
                  <code className="text-sm">
                    \
                    {item.pattern}
                  </code>
                  <button
                    type="button"
                    onClick={() => handleRemoveItem(activeTab, item.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <FiTrash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12">
            <h2 className="mb-4 text-xl font-bold">Command Replacements</h2>
            <div className="mb-6 rounded-lg bg-gray-50 p-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={replacementKey}
                  onChange={e => setReplacementKey(e.target.value)}
                  placeholder="Original command (e.g., emph)"
                  className="flex-1 rounded-lg border border-gray-300 px-4 py-2 focus:border-amberGold focus:outline-none focus:ring-1 focus:ring-amberGold"
                />
                <span className="flex items-center px-2 text-xl font-bold">
                  →
                </span>
                <input
                  type="text"
                  value={replacementValue}
                  onChange={e => setReplacementValue(e.target.value)}
                  placeholder="Replacement command (e.g., textit)"
                  className="flex-1 rounded-lg border border-gray-300 px-4 py-2 focus:border-amberGold focus:outline-none focus:ring-1 focus:ring-amberGold"
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      handleAddReplacement();
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={handleAddReplacement}
                  className="flex items-center gap-2 rounded-lg bg-amberGold px-4 py-2 font-semibold text-black hover:brightness-110"
                >
                  <IoMdAdd size={20} />
                  Add
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {Array.from(config.COMMAND_REPLACEMENTS).map(item => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-lg border border-gray-300 bg-white px-4 py-3 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <code className="text-sm">
                      \
                      {item.pattern}
                    </code>
                    <span className="text-gray-400">→</span>
                    <code className="text-sm">
                      \
                      {item.replacement}
                    </code>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleRemoveItem("COMMAND_REPLACEMENTS", item.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <FiTrash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LatexConfigEditor;
