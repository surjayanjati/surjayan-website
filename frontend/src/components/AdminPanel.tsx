"use client";

import { ChangeEvent, DragEvent, FormEvent, KeyboardEvent, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  Education,
  Experience,
  LinkItem,
  LabelValueItem,
  PlanningShowcaseItem,
  Project,
  ProjectGalleryItem,
  ProjectLinkKind,
  SectionContent,
  SiteContent,
  SkillGroup
} from "@/types/portfolio";
import {
  PROJECT_LINK_KIND_OPTIONS,
  getProjectLinkLabel,
  inferProjectLinkKind,
  normalizeProjectLink
} from "@/lib/projectLinks";
import { getApiUrl } from "@/lib/api-base-url";
import { getApiErrorMessage, readApiResponse } from "@/lib/api-response";
import { fallbackPortfolio } from "@/data/fallbackPortfolio";
import styles from "./admin.module.css";
const TOKEN_STORAGE_KEY = "surjayan_admin_token";
const PROJECT_IMAGE_UPLOAD_TOAST_ID = "project-image-upload";
const PLANNING_IMAGE_UPLOAD_TOAST_ID = "planning-image-upload";

type AdminViewKey =
  | "profile"
  | "home-copy"
  | "sections"
  | "experiences"
  | "planning"
  | "projects"
  | "skill-groups"
  | "education"
  | "json";

function toPrettyJson(value: unknown) {
  return JSON.stringify(value, null, 2);
}

function createEmptyExperience(): Experience {
  return {
    id: `experience-${Date.now()}`,
    role: "",
    company: "",
    companyNote: "",
    location: "",
    period: "",
    stack: [],
    achievements: []
  };
}

function createEmptyProject(): Project {
  return {
    id: `project-${Date.now()}`,
    name: "",
    category: "",
    period: "",
    galleryEyebrow: "",
    tagline: "",
    role: "",
    collaboration: "",
    status: "",
    summary: "",
    highlights: [],
    outcomes: [],
    stats: [],
    detailSections: [],
    technology: [],
    links: [],
    images: [],
    gallery: [],
    architectureGallery: []
  };
}

function createEmptyProjectGalleryItem(): ProjectGalleryItem {
  return {
    title: "",
    alt: "",
    src: ""
  };
}

function createEmptyPlanningShowcaseItem(): PlanningShowcaseItem {
  return {
    id: `planning-${Date.now()}`,
    projectName: "",
    title: "",
    description: "",
    imageSrc: "/main.jpeg"
  };
}

function createEmptyProjectLink(): LinkItem {
  return {
    label: "Web",
    value: "",
    href: "",
    kind: "web"
  };
}

function getProjectImages(project: Project) {
  return project.images ?? project.gallery ?? [];
}

function getFileNameWithoutExtension(fileName: string) {
  return fileName.replace(/\.[^.]+$/, "");
}

function readFileAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result !== "string") {
        reject(new Error("Unable to read file."));
        return;
      }

      resolve(reader.result);
    };

    reader.onerror = () => {
      reject(new Error("Unable to read file."));
    };

    reader.readAsDataURL(file);
  });
}

function normalizeSiteContent(content: SiteContent): SiteContent {
  const next = structuredClone(content) as SiteContent & {
    projects: Array<Project & { services?: string[] }>;
    ui: SiteContent["ui"] & {
      projectDetail: SiteContent["ui"]["projectDetail"] & { servicesLabel?: string };
    };
  };

  next.projects = next.projects.map((project) => {
    const projectCopy = { ...project } as Project & { services?: string[] };
    projectCopy.images = projectCopy.images ?? projectCopy.gallery ?? [];
    projectCopy.architectureGallery = projectCopy.architectureGallery ?? [];
    projectCopy.links = (projectCopy.links ?? []).map(normalizeProjectLink);
    delete projectCopy.services;
    return projectCopy;
  });

  next.planningShowcase =
    next.planningShowcase && next.planningShowcase.length
      ? next.planningShowcase
      : fallbackPortfolio.planningShowcase;

  next.ui.projectsSection.galleryEyebrow =
    next.ui.projectsSection.galleryEyebrow || "Mobile Product Views";
  next.ui.planningSection = next.ui.planningSection ?? fallbackPortfolio.ui.planningSection;

  delete next.ui.projectDetail.servicesLabel;

  return next;
}

function createEmptySkillGroup(): SkillGroup {
  return {
    category: "",
    items: []
  };
}

function createEmptyEducation(): Education {
  return {
    degree: "",
    institution: ""
  };
}

function createEmptyLink(): LinkItem {
  return {
    label: "",
    value: "",
    href: ""
  };
}

function createEmptyLabelValueItem(): LabelValueItem {
  return {
    label: "",
    value: ""
  };
}

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

function parseMonthYear(str: string): string | null {
  const parts = str.trim().split(/\s+/);
  if (parts.length === 2) {
    const monthName = parts[0];
    const year = parts[1];
    const monthIndex = MONTH_NAMES.findIndex(
      (m) => m.toLowerCase().startsWith(monthName.toLowerCase())
    );
    if (monthIndex !== -1 && /^\d{4}$/.test(year)) {
      const mm = String(monthIndex + 1).padStart(2, "0");
      return `${year}-${mm}`;
    }
  }
  return null;
}

function parsePeriodString(str: string) {
  const normalized = (str || "").trim();
  if (!normalized) {
    return {
      type: "calendar" as const,
      startMonth: "",
      endMonth: "",
      isPresent: true,
      isSingle: false,
      customText: ""
    };
  }
  
  const parts = normalized.split(/\s*-\s*/);
  if (parts.length === 1) {
    const my = parseMonthYear(parts[0]);
    if (my) {
      return {
        type: "calendar" as const,
        startMonth: my,
        endMonth: "",
        isPresent: false,
        isSingle: true,
        customText: ""
      };
    }
    return {
      type: "custom" as const,
      startMonth: "",
      endMonth: "",
      isPresent: false,
      isSingle: false,
      customText: normalized
    };
  } else if (parts.length === 2) {
    const startMy = parseMonthYear(parts[0]);
    if (!startMy) {
      return {
        type: "custom" as const,
        startMonth: "",
        endMonth: "",
        isPresent: false,
        isSingle: false,
        customText: normalized
      };
    }
    
    if (parts[1].toLowerCase() === "present") {
      return {
        type: "calendar" as const,
        startMonth: startMy,
        endMonth: "",
        isPresent: true,
        isSingle: false,
        customText: ""
      };
    }
    
    const endMy = parseMonthYear(parts[1]);
    if (endMy) {
      return {
        type: "calendar" as const,
        startMonth: startMy,
        endMonth: endMy,
        isPresent: false,
        isSingle: false,
        customText: ""
      };
    }
  }
  return {
    type: "custom" as const,
    startMonth: "",
    endMonth: "",
    isPresent: false,
    isSingle: false,
    customText: normalized
  };
}

function formatMonthYear(val: string): string {
  if (!val) return "";
  const parts = val.split("-");
  if (parts.length === 2) {
    const y = parts[0];
    const m = parseInt(parts[1], 10);
    if (m >= 1 && m <= 12) {
      return `${MONTH_NAMES[m - 1]} ${y}`;
    }
  }
  return val;
}

interface PeriodPickerProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

function PeriodPicker({ label, value, onChange, className }: PeriodPickerProps) {
  const parsed = useMemo(() => parsePeriodString(value), [value]);

  const [type, setType] = useState<"calendar" | "custom">(parsed.type);
  const [startMonth, setStartMonth] = useState(parsed.startMonth);
  const [endMonth, setEndMonth] = useState(parsed.endMonth);
  const [isPresent, setIsPresent] = useState(parsed.isPresent);
  const [isSingle, setIsSingle] = useState(parsed.isSingle);
  const [customText, setCustomText] = useState(parsed.customText);

  useEffect(() => {
    setType(parsed.type);
    setStartMonth(parsed.startMonth);
    setEndMonth(parsed.endMonth);
    setIsPresent(parsed.isPresent);
    setIsSingle(parsed.isSingle);
    setCustomText(parsed.customText);
  }, [parsed]);

  const triggerChange = (
    newType: "calendar" | "custom",
    newStart: string,
    newEnd: string,
    newIsPresent: boolean,
    newIsSingle: boolean,
    newCustom: string
  ) => {
    if (newType === "custom") {
      onChange(newCustom);
    } else {
      if (!newStart) {
        onChange("");
        return;
      }
      const startStr = formatMonthYear(newStart);
      if (newIsSingle) {
        onChange(startStr);
      } else if (newIsPresent) {
        onChange(`${startStr} - Present`);
      } else {
        const endStr = newEnd ? formatMonthYear(newEnd) : "";
        if (endStr) {
          onChange(`${startStr} - ${endStr}`);
        } else {
          onChange(startStr);
        }
      }
    }
  };

  const handleTypeChange = (newType: "calendar" | "custom") => {
    setType(newType);
    if (newType === "calendar") {
      const now = new Date();
      const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
      const defaultStart = startMonth || currentMonth;
      setStartMonth(defaultStart);
      triggerChange(newType, defaultStart, endMonth, isPresent, isSingle, customText);
    } else {
      const currentString = generatePeriodString();
      setCustomText(currentString);
      triggerChange(newType, startMonth, endMonth, isPresent, isSingle, currentString);
    }
  };

  const generatePeriodString = () => {
    if (type === "custom") return customText;
    if (!startMonth) return "";
    const startStr = formatMonthYear(startMonth);
    if (isSingle) return startStr;
    if (isPresent) return `${startStr} - Present`;
    if (!endMonth) return startStr;
    return `${startStr} - ${formatMonthYear(endMonth)}`;
  };

  return (
    <div className={`${styles.field} ${className ?? ""}`}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span>{label}</span>
        <div style={{ display: "flex", gap: "0.8rem", fontSize: "0.82rem" }}>
          <label style={{ display: "flex", alignItems: "center", gap: "0.25rem", cursor: "pointer" }}>
            <input
              type="radio"
              checked={type === "calendar"}
              onChange={() => handleTypeChange("calendar")}
              style={{ accentColor: "#111" }}
            />
            Calendar Range
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: "0.25rem", cursor: "pointer" }}>
            <input
              type="radio"
              checked={type === "custom"}
              onChange={() => handleTypeChange("custom")}
              style={{ accentColor: "#111" }}
            />
            Custom Text
          </label>
        </div>
      </div>

      {type === "custom" ? (
        <input
          type="text"
          value={customText}
          placeholder="e.g. Featured Product Build"
          onChange={(e) => {
            setCustomText(e.target.value);
            triggerChange("custom", startMonth, endMonth, isPresent, isSingle, e.target.value);
          }}
        />
      ) : (
        <div style={{ display: "grid", gap: "0.75rem", background: "rgba(0,0,0,0.02)", padding: "0.8rem", borderRadius: "0.8rem", border: "1px solid rgba(0,0,0,0.06)" }}>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <label style={{ display: "flex", flexDirection: "column", gap: "0.25rem", flex: 1, minWidth: "120px" }}>
              <span style={{ fontSize: "0.74rem", opacity: 0.8 }}>Start Month</span>
              <input
                type="month"
                value={startMonth}
                style={{ padding: "0.4rem 0.6rem", borderRadius: "0.5rem", border: "1px solid rgba(0,0,0,0.1)", font: "inherit" }}
                onChange={(e) => {
                  setStartMonth(e.target.value);
                  triggerChange("calendar", e.target.value, endMonth, isPresent, isSingle, customText);
                }}
              />
            </label>

            {!isSingle && (
              <label style={{ display: "flex", flexDirection: "column", gap: "0.25rem", flex: 1, minWidth: "120px" }}>
                <span style={{ fontSize: "0.74rem", opacity: 0.8 }}>End Month</span>
                <input
                  type="month"
                  value={endMonth}
                  disabled={isPresent}
                  style={{ padding: "0.4rem 0.6rem", borderRadius: "0.5rem", border: "1px solid rgba(0,0,0,0.1)", font: "inherit", opacity: isPresent ? 0.5 : 1 }}
                  onChange={(e) => {
                    setEndMonth(e.target.value);
                    triggerChange("calendar", startMonth, e.target.value, isPresent, isSingle, customText);
                  }}
                />
              </label>
            )}
          </div>

          <div style={{ display: "flex", gap: "1.2rem", flexWrap: "wrap", fontSize: "0.82rem", borderTop: "1px solid rgba(0,0,0,0.06)", paddingTop: "0.5rem" }}>
            <label style={{ display: "flex", alignItems: "center", gap: "0.3rem", cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={isSingle}
                style={{ accentColor: "#111" }}
                onChange={(e) => {
                  const check = e.target.checked;
                  setIsSingle(check);
                  triggerChange("calendar", startMonth, endMonth, isPresent, check, customText);
                }}
              />
              Single Month (No Range)
            </label>

            {!isSingle && (
              <label style={{ display: "flex", alignItems: "center", gap: "0.3rem", cursor: "pointer" }}>
                <input
                  type="checkbox"
                  checked={isPresent}
                  style={{ accentColor: "#111" }}
                  onChange={(e) => {
                    const check = e.target.checked;
                    setIsPresent(check);
                    triggerChange("calendar", startMonth, endMonth, check, isSingle, customText);
                  }}
                />
                Ongoing (Present)
              </label>
            )}
          </div>
          
          <div style={{ fontSize: "0.78rem", color: "#555", marginTop: "0.2rem" }}>
            <strong>Preview:</strong> {generatePeriodString() || "(Empty)"}
          </div>
        </div>
      )}
    </div>
  );
}

interface FieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  autoComplete?: string;
  multiline?: boolean;
  rows?: number;
  placeholder?: string;
  className?: string;
}

interface SelectFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
  className?: string;
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  autoComplete,
  multiline = false,
  rows = 4,
  placeholder,
  className
}: FieldProps) {
  return (
    <label className={`${styles.field} ${className ?? ""}`}>
      <span>{label}</span>
      {multiline ? (
        <textarea
          value={value}
          rows={rows}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : (
        <input
          type={type}
          value={value}
          autoComplete={autoComplete}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
    </label>
  );
}

function SelectField({ label, value, onChange, options, className }: SelectFieldProps) {
  return (
    <label className={`${styles.field} ${className ?? ""}`}>
      <span>{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

interface TagFieldProps {
  label: string;
  items: string[];
  onChange: (items: string[]) => void;
  placeholder?: string;
  className?: string;
}

function TagField({
  label,
  items,
  onChange,
  placeholder = "Add item and press Enter",
  className
}: TagFieldProps) {
  const [draftValue, setDraftValue] = useState("");

  function commitValue() {
    const nextValue = draftValue.trim();

    if (!nextValue) {
      return;
    }

    onChange([...items, nextValue]);
    setDraftValue("");
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      commitValue();
    }
  }

  return (
    <label className={`${styles.field} ${className ?? ""}`}>
      <span>{label}</span>
      <div className={styles.tagField}>
        <div className={styles.tagList}>
          {items.map((item, index) => (
            <span key={`tag-${index}`} className={styles.tagChip}>
              <span>{item}</span>
              <button
                type="button"
                className={styles.tagRemove}
                onClick={() => onChange(items.filter((_, currentIndex) => currentIndex !== index))}
                aria-label={`Remove ${item}`}
              >
                x
              </button>
            </span>
          ))}
        </div>
        <input
          type="text"
          value={draftValue}
          placeholder={placeholder}
          onChange={(event) => setDraftValue(event.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={commitValue}
        />
      </div>
    </label>
  );
}

function moveItem<T>(items: T[], fromIndex: number, toIndex: number) {
  if (
    fromIndex === toIndex ||
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= items.length ||
    toIndex >= items.length
  ) {
    return items;
  }

  const nextItems = [...items];
  const [movedItem] = nextItems.splice(fromIndex, 1);
  nextItems.splice(toIndex, 0, movedItem);
  return nextItems;
}

interface EditableListFieldProps {
  label: string;
  items: string[];
  onChange: (items: string[]) => void;
  addLabel?: string;
  placeholder?: string;
  className?: string;
}

function EditableListField({
  label,
  items,
  onChange,
  addLabel = "Add Item",
  placeholder = "Write here",
  className
}: EditableListFieldProps) {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  function handleDragStart(index: number) {
    setDraggedIndex(index);
  }

  function handleDrop(targetIndex: number) {
    if (draggedIndex === null) {
      return;
    }

    onChange(moveItem(items, draggedIndex, targetIndex));
    setDraggedIndex(null);
    setHoveredIndex(null);
  }

  function handleDragEnd() {
    setDraggedIndex(null);
    setHoveredIndex(null);
  }

  function updateItem(index: number, value: string) {
    onChange(items.map((item, currentIndex) => (currentIndex === index ? value : item)));
  }

  function removeItem(index: number) {
    onChange(items.filter((_, currentIndex) => currentIndex !== index));
  }

  return (
    <label className={`${styles.field} ${className ?? ""}`}>
      <span>{label}</span>
      <div className={styles.editableListField}>
        <div className={styles.editableList}>
          {items.map((item, index) => (
            <div
              key={`editable-list-item-${index}`}
              className={`${styles.editableListItem} ${
                hoveredIndex === index ? styles.editableListItemHover : ""
              }`}
              onDragOver={(event: DragEvent<HTMLDivElement>) => {
                event.preventDefault();
                if (draggedIndex !== null && draggedIndex !== index) {
                  setHoveredIndex(index);
                }
              }}
              onDrop={() => handleDrop(index)}
            >
              <button
                type="button"
                draggable
                className={styles.dragHandle}
                aria-label={`Drag ${label} ${index + 1}`}
                onDragStart={() => handleDragStart(index)}
                onDragEnd={handleDragEnd}
              >
                ::
              </button>

              <textarea
                value={item}
                rows={3}
                placeholder={placeholder}
                onChange={(event) => updateItem(index, event.target.value)}
              />

              <button
                type="button"
                className={styles.tagRemove}
                onClick={() => removeItem(index)}
                aria-label={`Remove ${label} ${index + 1}`}
              >
                x
              </button>
            </div>
          ))}
        </div>

        <button
          type="button"
          className={styles.smallButton}
          onClick={() => onChange([...items, ""])}
        >
          {addLabel}
        </button>
      </div>
    </label>
  );
}

interface SectionPanelProps {
  title: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}

function SectionPanel({ title, actions, children }: SectionPanelProps) {
  return (
    <section className={styles.panel}>
      <div className={styles.panelHeader}>
        <h2>{title}</h2>
        {actions ? <div className={styles.panelActions}>{actions}</div> : null}
      </div>
      <div className={styles.panelBody}>{children}</div>
    </section>
  );
}

export function AdminPanel() {
  const [authForm, setAuthForm] = useState({
    email: "",
    password: ""
  });
  const [showPassword, setShowPassword] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [content, setContent] = useState<SiteContent | null>(null);
  const [rawJson, setRawJson] = useState("");
  const [activeView, setActiveView] = useState<AdminViewKey>("profile");
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [uploadingProjectId, setUploadingProjectId] = useState<string | null>(null);
  const [uploadingPlanningId, setUploadingPlanningId] = useState<string | null>(null);
  const [expandedProjectIndex, setExpandedProjectIndex] = useState<number | null>(null);

  function moveExpandedProjectIndex(fromIndex: number, toIndex: number) {
    setExpandedProjectIndex((current) => {
      if (current === null) {
        return current;
      }

      if (current === fromIndex) {
        return toIndex;
      }

      if (fromIndex < toIndex && current > fromIndex && current <= toIndex) {
        return current - 1;
      }

      if (fromIndex > toIndex && current >= toIndex && current < fromIndex) {
        return current + 1;
      }

      return current;
    });
  }

  async function fetchAdminContent(currentToken: string) {
    setIsLoading(true);

    try {
      const response = await fetch(getApiUrl("/api/admin/site-content"), {
        headers: {
          Authorization: `Bearer ${currentToken}`
        }
      });

      const payload = await readApiResponse<{
        content?: SiteContent;
        message?: string;
      }>(response, "Unable to load admin content.");

      if (!response.ok || !payload.content) {
        throw new Error(payload.message || "Unable to load admin content.");
      }

      const normalizedContent = normalizeSiteContent(payload.content);
      setContent(normalizedContent);
      setRawJson(toPrettyJson(normalizedContent));
      toast.success("Content loaded.");
    } catch (error) {
      const message = getApiErrorMessage(error, "Unable to load admin content.");

      if (message.toLowerCase().includes("authentication")) {
        localStorage.removeItem(TOKEN_STORAGE_KEY);
        setToken(null);
      }

      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    const storedToken = localStorage.getItem(TOKEN_STORAGE_KEY);

    if (storedToken) {
      setToken(storedToken);
      void fetchAdminContent(storedToken);
    }
  }, []);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch(getApiUrl("/api/admin/login"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(authForm)
      });

      const payload = await readApiResponse<{
        token?: string;
        message?: string;
      }>(response, "Unable to log in.");

      if (!response.ok || !payload.token) {
        throw new Error(payload.message || "Unable to log in.");
      }

      localStorage.setItem(TOKEN_STORAGE_KEY, payload.token);
      setToken(payload.token);
      await fetchAdminContent(payload.token);
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Unable to log in."));
    } finally {
      setIsLoading(false);
    }
  }

  function logout() {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken(null);
    setContent(null);
    setRawJson("");
    toast.success("Logged out.");
  }

  function updateContent(updater: (draft: SiteContent) => void) {
    setContent((current) => {
      if (!current) {
        return current;
      }

      const next = structuredClone(current);
      updater(next);
      setRawJson(toPrettyJson(next));
      return next;
    });
  }

  async function saveContent(nextContent: SiteContent) {
    if (!token) {
      toast.error("Please log in again.");
      return;
    }

    setIsSaving(true);

    try {
      const response = await fetch(getApiUrl("/api/admin/site-content"), {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(normalizeSiteContent(nextContent))
      });

      const payload = await readApiResponse<{
        success?: boolean;
        content?: SiteContent;
        message?: string;
      }>(response, "Unable to save content.");

      if (!response.ok || !payload.content) {
        throw new Error(payload.message || "Unable to save content.");
      }

      const normalizedContent = normalizeSiteContent(payload.content);
      setContent(normalizedContent);
      setRawJson(toPrettyJson(normalizedContent));
      toast.success("Changes saved.");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Unable to save content."));
    } finally {
      setIsSaving(false);
    }
  }

  async function saveStructured() {
    if (!content) {
      return;
    }

    await saveContent(content);
  }

  async function saveRawJson() {
    try {
      const parsed = JSON.parse(rawJson) as SiteContent;
      await saveContent(normalizeSiteContent(parsed));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Invalid JSON payload.");
    }
  }

  async function uploadImageAsset(scopeId: string, file: File) {
    if (!token) {
      throw new Error("Please log in again.");
    }

    const imageData = await readFileAsDataUrl(file);
    const response = await fetch(getApiUrl("/api/admin/project-images/upload"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        projectId: scopeId,
        fileName: file.name,
        imageData
      })
    });

    const payload = await readApiResponse<{
      success?: boolean;
      url?: string;
      message?: string;
    }>(response, "Unable to upload image.");

    if (!response.ok || !payload.url) {
      throw new Error(payload.message || "Unable to upload image.");
    }

    return payload.url;
  }

  async function uploadProjectImages(projectIndex: number, files: File[]) {
    if (!token || !content) {
      toast.error("Please log in again.");
      return;
    }

    if (!files.length) {
      return;
    }

    const project = content.projects[projectIndex];

    if (!project) {
      toast.error("Project not found.");
      return;
    }

    setUploadingProjectId(project.id || `project-${projectIndex}`);
    toast.loading(
      files.length === 1
        ? `Uploading ${files[0].name}...`
        : `Uploading ${files.length} project images...`,
      {
        id: PROJECT_IMAGE_UPLOAD_TOAST_ID
      }
    );

    try {
      const uploadedItems = await Promise.all(
        files.map(async (file) => {
          const uploadedUrl = await uploadImageAsset(project.id || `project-${projectIndex}`, file);
          const defaultTitle = getFileNameWithoutExtension(file.name);

          return {
            title: defaultTitle,
            alt: defaultTitle,
            src: uploadedUrl
          };
        })
      );

      updateContent((draft) => {
        draft.projects[projectIndex].images =
          draft.projects[projectIndex].images ?? draft.projects[projectIndex].gallery ?? [];
        draft.projects[projectIndex].images?.push(...uploadedItems);
      });

      toast.success(
        files.length === 1
          ? `${files[0].name} uploaded. Click Save Changes to store it in DB.`
          : `${files.length} project images uploaded. Click Save Changes to store them in DB.`,
        {
          id: PROJECT_IMAGE_UPLOAD_TOAST_ID
        }
      );
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to upload project images.", {
        id: PROJECT_IMAGE_UPLOAD_TOAST_ID
      });
    } finally {
      setUploadingProjectId(null);
    }
  }

  async function handleProjectImageFileChange(
    projectIndex: number,
    event: ChangeEvent<HTMLInputElement>
  ) {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";

    await uploadProjectImages(projectIndex, files);
  }

  async function uploadPlanningImages(files: File[]) {
    if (!token || !content) {
      toast.error("Please log in again.");
      return;
    }

    if (!files.length) {
      return;
    }

    setUploadingPlanningId("planning-bulk");
    toast.loading(
      files.length === 1
        ? `Uploading ${files[0].name}...`
        : `Uploading ${files.length} planning images...`,
      { id: PLANNING_IMAGE_UPLOAD_TOAST_ID }
    );

    try {
      const uploadedItems: PlanningShowcaseItem[] = [];

      for (const [index, file] of files.entries()) {
        const uploadedUrl = await uploadImageAsset("planning-showcase", file);

        uploadedItems.push({
          id: `planning-${Date.now()}-${index}`,
          projectName: "",
          title: "",
          description: "",
          imageSrc: uploadedUrl
        });
      }

      updateContent((draft) => {
        draft.planningShowcase.push(...uploadedItems);
      });

      toast.success(
        files.length === 1
          ? `${files[0].name} uploaded. Click Save Changes to store it in DB.`
          : `${files.length} planning cards created. Click Save Changes to store them in DB.`,
        { id: PLANNING_IMAGE_UPLOAD_TOAST_ID }
      );
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to upload planning images.", {
        id: PLANNING_IMAGE_UPLOAD_TOAST_ID
      });
    } finally {
      setUploadingPlanningId(null);
    }
  }

  async function replacePlanningImage(planningIndex: number, file: File) {
    if (!token || !content) {
      toast.error("Please log in again.");
      return;
    }

    const planningItem = content.planningShowcase[planningIndex];

    if (!planningItem) {
      toast.error("Planning card not found.");
      return;
    }

    const planningUploadId = planningItem.id || `planning-${planningIndex}`;
    setUploadingPlanningId(planningUploadId);
    toast.loading(`Uploading ${file.name}...`, {
      id: PLANNING_IMAGE_UPLOAD_TOAST_ID
    });

    try {
      const uploadedUrl = await uploadImageAsset(planningUploadId, file);

      updateContent((draft) => {
        draft.planningShowcase[planningIndex].imageSrc = uploadedUrl;
      });

      toast.success(`${file.name} uploaded. Click Save Changes to store it in DB.`, {
        id: PLANNING_IMAGE_UPLOAD_TOAST_ID
      });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to replace planning image.", {
        id: PLANNING_IMAGE_UPLOAD_TOAST_ID
      });
    } finally {
      setUploadingPlanningId(null);
    }
  }

  async function handlePlanningImageFileChange(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";

    await uploadPlanningImages(files);
  }

  async function handlePlanningCardImageFileChange(
    planningIndex: number,
    event: ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file) {
      return;
    }

    await replacePlanningImage(planningIndex, file);
  }

  const sectionEntries = useMemo(
    () =>
      content
        ? ([
            ["about", content.sections.about],
            ["experience", content.sections.experience],
            ["projects", content.sections.projects],
            ["skills", content.sections.skills],
            ["contact", content.sections.contact]
          ] as Array<[keyof SiteContent["sections"], SectionContent]>)
        : [],
    [content]
  );

  const adminViews: Array<{ key: AdminViewKey; label: string; hint: string }> = [
    { key: "profile", label: "Profile", hint: "Name, summary, contact links" },
    { key: "home-copy", label: "Home Copy", hint: "Hero text, about intro, focus cards" },
    { key: "sections", label: "Sections", hint: "Headings and about themes" },
    { key: "experiences", label: "Experiences", hint: "Timeline roles and stacks" },
    { key: "planning", label: "Planning", hint: "Planning showcase section and cards" },
    { key: "projects", label: "Projects", hint: "Project pages and narratives" },
    { key: "skill-groups", label: "Themes", hint: "Capability categories" },
    { key: "education", label: "Education", hint: "Degree and institution" },
    { key: "json", label: "Raw JSON", hint: "Full document editor" }
  ];
  const activeViewDetails = adminViews.find((view) => view.key === activeView) ?? adminViews[0];

  if (!token || !content) {
    return (
      <main className={styles.page}>
        <section className={styles.authShell}>
          <div className={styles.authCard}>
            <div className={styles.authCopy}>
              <span className={styles.kicker}>Admin</span>
              <h1>Portfolio control panel</h1>
              <p>Sign in to edit the live Mongo-backed portfolio content.</p>
            </div>

            <form className={styles.authForm} autoComplete="off" onSubmit={handleLogin}>
              <Field
                label="Email"
                type="email"
                value={authForm.email}
                autoComplete="off"
                onChange={(value) => setAuthForm((current) => ({ ...current, email: value }))}
              />
              <Field
                label="Password"
                type={showPassword ? "text" : "password"}
                value={authForm.password}
                autoComplete="new-password"
                onChange={(value) => setAuthForm((current) => ({ ...current, password: value }))}
              />

              <label className={styles.checkboxRow}>
                <input
                  type="checkbox"
                  checked={showPassword}
                  onChange={(event) => setShowPassword(event.target.checked)}
                />
                <span>Show password</span>
              </label>

              <button className={styles.primaryButton} type="submit" disabled={isLoading}>
                {isLoading ? "Signing in..." : "Login"}
              </button>
            </form>
          </div>
        </section>
      </main>
    );
  }

  const planningShowcasePanel = (
    <SectionPanel title="Planning Showcase">
      <div className={styles.subsection}>
        <div className={styles.subsectionHeader}>
          <h3>Section Copy</h3>
        </div>

        <div className={styles.grid}>
          <Field
            className={styles.fullWidth}
            label="Quote"
            multiline
            rows={3}
            value={content.ui.planningSection.quote}
            onChange={(value) =>
              updateContent((draft) => {
                draft.ui.planningSection.quote = value;
              })
            }
          />
          <Field
            label="Eyebrow"
            value={content.ui.planningSection.eyebrow}
            onChange={(value) =>
              updateContent((draft) => {
                draft.ui.planningSection.eyebrow = value;
              })
            }
          />
          <Field
            className={styles.fullWidth}
            label="Title"
            multiline
            rows={3}
            value={content.ui.planningSection.title}
            onChange={(value) =>
              updateContent((draft) => {
                draft.ui.planningSection.title = value;
              })
            }
          />
          <Field
            className={styles.fullWidth}
            label="Description"
            multiline
            rows={4}
            value={content.ui.planningSection.description}
            onChange={(value) =>
              updateContent((draft) => {
                draft.ui.planningSection.description = value;
              })
            }
          />
        </div>
      </div>

      <div className={styles.subsection}>
        <div className={styles.subsectionHeader}>
          <h3>Planning Cards</h3>
          <div className={styles.cardToolbarActions}>
            <label className={styles.smallButton}>
              <span>{uploadingPlanningId === "planning-bulk" ? "Uploading..." : "Upload Images"}</span>
              <input
                type="file"
                accept="image/*"
                multiple
                hidden
                disabled={uploadingPlanningId === "planning-bulk"}
                onChange={(event) => void handlePlanningImageFileChange(event)}
              />
            </label>
            <button
              className={styles.smallButton}
              type="button"
              onClick={() =>
                updateContent((draft) => {
                  draft.planningShowcase.push(createEmptyPlanningShowcaseItem());
                })
              }
            >
              Add Card
            </button>
          </div>
        </div>

        <div className={styles.cardStack}>
          {content.planningShowcase.map((item, index) => (
            <article key={`planning-card-editor-${index}`} className={styles.itemCard}>
                <div className={styles.cardToolbar}>
                  <strong>{item.projectName || item.title || `Planning Card ${index + 1}`}</strong>
                  <div className={styles.cardToolbarActions}>
                  <button
                    className={styles.smallButton}
                    type="button"
                    disabled={index === 0}
                    onClick={() =>
                      updateContent((draft) => {
                        draft.planningShowcase = moveItem(
                          draft.planningShowcase,
                          index,
                          index - 1
                        );
                      })
                    }
                  >
                    Up
                  </button>
                  <button
                    className={styles.smallButton}
                    type="button"
                    disabled={index === content.planningShowcase.length - 1}
                    onClick={() =>
                      updateContent((draft) => {
                        draft.planningShowcase = moveItem(
                          draft.planningShowcase,
                          index,
                          index + 1
                        );
                      })
                    }
                  >
                    Down
                  </button>
                  <label className={styles.smallButton}>
                    <span>
                      {uploadingPlanningId === (item.id || `planning-${index}`)
                        ? "Uploading..."
                        : "Replace Image"}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      disabled={uploadingPlanningId === (item.id || `planning-${index}`)}
                      onChange={(event) => void handlePlanningCardImageFileChange(index, event)}
                    />
                  </label>
                  <button
                    className={styles.deleteButton}
                    type="button"
                    onClick={() =>
                      updateContent((draft) => {
                        draft.planningShowcase.splice(index, 1);
                      })
                    }
                  >
                    Remove
                  </button>
                </div>
              </div>

              {item.imageSrc ? (
                <div className={styles.mediaPreviewBlock}>
                  <span className={styles.mediaPreviewLabel}>Preview</span>
                  <div className={styles.mediaPreviewFrame}>
                    <img
                      src={item.imageSrc}
                      alt={item.projectName || item.title || `Planning preview ${index + 1}`}
                      className={styles.mediaPreviewImage}
                      loading="lazy"
                    />
                  </div>
                </div>
              ) : null}

              <div className={styles.grid}>
                <Field
                  label="ID"
                  value={item.id}
                  onChange={(value) =>
                    updateContent((draft) => {
                      draft.planningShowcase[index].id = value;
                    })
                  }
                />
                <Field
                  label="Project Name"
                  value={item.projectName}
                  onChange={(value) =>
                    updateContent((draft) => {
                      draft.planningShowcase[index].projectName = value;
                    })
                  }
                />
                <Field
                  className={styles.fullWidth}
                  label="Card Title"
                  value={item.title}
                  onChange={(value) =>
                    updateContent((draft) => {
                      draft.planningShowcase[index].title = value;
                    })
                  }
                />
                <Field
                  className={styles.fullWidth}
                  label="Description"
                  multiline
                  rows={4}
                  value={item.description}
                  onChange={(value) =>
                    updateContent((draft) => {
                      draft.planningShowcase[index].description = value;
                    })
                  }
                />
                <label className={`${styles.field} ${styles.fullWidth}`}>
                  <span>Uploaded Image</span>
                  <input type="text" value={item.imageSrc} readOnly />
                </label>
              </div>
            </article>
          ))}
        </div>
      </div>
    </SectionPanel>
  );

  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <aside className={styles.sidebar}>
          <div className={styles.brandBlock}>
            <span className={styles.kicker}>Admin</span>
            <h1>Surjayan portfolio</h1>
            <p>Manage the full site document stored in MongoDB.</p>
          </div>

          <div className={styles.sidebarNav}>
            <span className={styles.sidebarLabel}>Content Areas</span>
            <div className={styles.sidebarGroup}>
              {adminViews.map((view) => (
                <button
                  key={view.key}
                  className={activeView === view.key ? styles.sidebarButtonActive : styles.sidebarButton}
                  onClick={() => setActiveView(view.key)}
                  type="button"
                >
                  <span>{view.label}</span>
                  <small>{view.hint}</small>
                </button>
              ))}
            </div>
          </div>

          <div className={styles.sidebarFooter}>
            <button className={styles.ghostButton} onClick={logout} type="button">
              Logout
            </button>
          </div>
        </aside>

        <section className={styles.workspace}>
          <div className={styles.workspaceHeader}>
            <div className={styles.workspaceIntro}>
              <span className={styles.workspaceEyebrow}>Editing</span>
              <h2>{activeViewDetails.label}</h2>
              <p>{activeViewDetails.hint}</p>
            </div>

            <div className={styles.workspaceActions}>
              {activeView === "json" ? (
                <>
                  <button className={styles.secondaryButton} type="button" onClick={() => setRawJson(toPrettyJson(content))}>
                    Reset JSON
                  </button>
                  <button className={styles.primaryButton} type="button" onClick={() => void saveRawJson()} disabled={isSaving}>
                    {isSaving ? "Saving..." : "Save JSON"}
                  </button>
                </>
              ) : (
                <>
                  <button className={styles.secondaryButton} onClick={() => void fetchAdminContent(token)} disabled={isLoading} type="button">
                    Reload
                  </button>
                  <button className={styles.primaryButton} onClick={() => void saveStructured()} disabled={isSaving} type="button">
                    {isSaving ? "Saving..." : "Save Changes"}
                  </button>
                </>
              )}
            </div>
          </div>

          {activeView === "profile" ? (
            <div className={styles.panelStack}>
              <SectionPanel title="Profile">
                <div className={styles.grid}>
                  <Field label="Name" value={content.profile.name} onChange={(value) => updateContent((draft) => { draft.profile.name = value; })} />
                  <Field label="Title" value={content.profile.title} onChange={(value) => updateContent((draft) => { draft.profile.title = value; })} />
                  <Field label="Location" value={content.profile.location} onChange={(value) => updateContent((draft) => { draft.profile.location = value; })} />
                  <Field label="Greeting" value={content.profile.greeting} onChange={(value) => updateContent((draft) => { draft.profile.greeting = value; })} />
                  <Field
                    className={styles.fullWidth}
                    label="Availability"
                    value={content.profile.availability}
                    onChange={(value) => updateContent((draft) => { draft.profile.availability = value; })}
                  />
                  <Field
                    className={styles.fullWidth}
                    label="Summary"
                    value={content.profile.summary}
                    multiline
                    rows={4}
                    onChange={(value) => updateContent((draft) => { draft.profile.summary = value; })}
                  />
                </div>

                <div className={styles.subsection}>
                  <div className={styles.subsectionHeader}>
                    <h3>Links</h3>
                    <button
                      className={styles.smallButton}
                      type="button"
                      onClick={() => updateContent((draft) => {
                        draft.profile.links.push(createEmptyLink());
                      })}
                    >
                      Add Link
                    </button>
                  </div>

                  <div className={styles.cardStack}>
                    {content.profile.links.map((link, index) => (
                      <article key={`link-${index}`} className={styles.itemCard}>
                        <div className={styles.cardToolbar}>
                          <strong>Link {index + 1}</strong>
                          <button
                            className={styles.deleteButton}
                            type="button"
                            onClick={() =>
                              updateContent((draft) => {
                                draft.profile.links.splice(index, 1);
                              })
                            }
                          >
                            Remove
                          </button>
                        </div>

                        <div className={styles.grid}>
                          <Field label="Label" value={link.label} onChange={(value) => updateContent((draft) => { draft.profile.links[index].label = value; })} />
                          <Field label="Value" value={link.value} onChange={(value) => updateContent((draft) => { draft.profile.links[index].value = value; })} />
                          <Field className={styles.fullWidth} label="Href" value={link.href} onChange={(value) => updateContent((draft) => { draft.profile.links[index].href = value; })} />
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </SectionPanel>
            </div>
          ) : null}

          {activeView === "home-copy" ? (
            <div className={styles.panelStack}>
              <SectionPanel title="Hero Copy">
                <div className={styles.grid}>
                  <Field
                    className={styles.fullWidth}
                    label="Hero Panel Lead"
                    value={content.ui.homeHero.panelLead}
                    multiline
                    rows={4}
                    onChange={(value) =>
                      updateContent((draft) => {
                        draft.ui.homeHero.panelLead = value;
                      })
                    }
                  />
                </div>

                <div className={styles.subsection}>
                  <div className={styles.subsectionHeader}>
                    <h3>Focus Cards</h3>
                    <button
                      className={styles.smallButton}
                      type="button"
                      onClick={() =>
                        updateContent((draft) => {
                          draft.ui.homeHero.panelCards.push(createEmptyLabelValueItem());
                        })
                      }
                    >
                      Add Card
                    </button>
                  </div>

                  <div className={styles.cardStack}>
                    {content.ui.homeHero.panelCards.map((card, index) => (
                      <article key={`panel-card-${index}`} className={styles.itemCard}>
                        <div className={styles.cardToolbar}>
                          <strong>{card.label || `Card ${index + 1}`}</strong>
                          <button
                            className={styles.deleteButton}
                            type="button"
                            onClick={() =>
                              updateContent((draft) => {
                                draft.ui.homeHero.panelCards.splice(index, 1);
                              })
                            }
                          >
                            Remove
                          </button>
                        </div>

                        <div className={styles.grid}>
                          <Field
                            label="Label"
                            value={card.label}
                            onChange={(value) =>
                              updateContent((draft) => {
                                draft.ui.homeHero.panelCards[index].label = value;
                              })
                            }
                          />
                          <Field
                            className={styles.fullWidth}
                            label="Value"
                            value={card.value}
                            multiline
                            rows={3}
                            onChange={(value) =>
                              updateContent((draft) => {
                                draft.ui.homeHero.panelCards[index].value = value;
                              })
                            }
                          />
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </SectionPanel>

              <SectionPanel title="About Intro Copy">
                <div className={styles.grid}>
                  <Field
                    className={styles.fullWidth}
                    label="About Bio Paragraphs"
                    multiline
                    rows={8}
                    value={(content.sections.about.bio ?? []).join("\n")}
                    onChange={(value) =>
                      updateContent((draft) => {
                        draft.sections.about.bio = value
                          .split("\n")
                          .map((item) => item.trim())
                          .filter(Boolean);
                      })
                    }
                  />
                </div>
              </SectionPanel>

              <SectionPanel title="Projects Page Intro">
                <div className={styles.grid}>
                  <Field
                    label="Eyebrow"
                    value={content.ui.projectsPage.eyebrow}
                    onChange={(value) =>
                      updateContent((draft) => {
                        draft.ui.projectsPage.eyebrow = value;
                      })
                    }
                  />
                  <Field
                    className={styles.fullWidth}
                    label="Title"
                    multiline
                    rows={3}
                    value={content.ui.projectsPage.title}
                    onChange={(value) =>
                      updateContent((draft) => {
                        draft.ui.projectsPage.title = value;
                      })
                    }
                  />
                  <Field
                    className={styles.fullWidth}
                    label="Description"
                    multiline
                    rows={4}
                    value={content.ui.projectsPage.description}
                    onChange={(value) =>
                      updateContent((draft) => {
                        draft.ui.projectsPage.description = value;
                      })
                    }
                  />
                </div>

                <div className={styles.subsection}>
                  <div className={styles.subsectionHeader}>
                    <h3>Overview Cards</h3>
                    <button
                      className={styles.smallButton}
                      type="button"
                      onClick={() =>
                        updateContent((draft) => {
                          draft.ui.projectsPage.metrics = draft.ui.projectsPage.metrics ?? [];
                          draft.ui.projectsPage.metrics.push(createEmptyLabelValueItem());
                        })
                      }
                    >
                      Add Card
                    </button>
                  </div>

                  <div className={styles.cardStack}>
                    {(content.ui.projectsPage.metrics ?? []).map((card, index) => (
                      <article key={`projects-page-card-${index}`} className={styles.itemCard}>
                        <div className={styles.cardToolbar}>
                          <strong>{card.label || `Card ${index + 1}`}</strong>
                          <button
                            className={styles.deleteButton}
                            type="button"
                            onClick={() =>
                              updateContent((draft) => {
                                draft.ui.projectsPage.metrics?.splice(index, 1);
                              })
                            }
                          >
                            Remove
                          </button>
                        </div>

                        <div className={styles.grid}>
                          <Field
                            label="Label"
                            value={card.label}
                            onChange={(value) =>
                              updateContent((draft) => {
                                draft.ui.projectsPage.metrics![index].label = value;
                              })
                            }
                          />
                          <Field
                            label="Value"
                            value={card.value}
                            onChange={(value) =>
                              updateContent((draft) => {
                                draft.ui.projectsPage.metrics![index].value = value;
                              })
                            }
                          />
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </SectionPanel>

              <SectionPanel title="Project Cards Copy">
                <div className={styles.grid}>
                  <Field
                    label="Gallery Eyebrow"
                    value={content.ui.projectsSection.galleryEyebrow}
                    onChange={(value) =>
                      updateContent((draft) => {
                        draft.ui.projectsSection.galleryEyebrow = value;
                      })
                    }
                  />
                  <Field
                    label="Case Study CTA"
                    value={content.ui.projectsSection.caseStudyCta}
                    onChange={(value) =>
                      updateContent((draft) => {
                        draft.ui.projectsSection.caseStudyCta = value;
                      })
                    }
                  />
                  <Field
                    label="Browse All CTA"
                    value={content.ui.projectsSection.browseAllCta}
                    onChange={(value) =>
                      updateContent((draft) => {
                        draft.ui.projectsSection.browseAllCta = value;
                      })
                    }
                  />
                </div>
              </SectionPanel>

            </div>
          ) : null}

          {activeView === "sections" ? (
            <div className={styles.panelStack}>
              <SectionPanel title="Sections">
                <div className={styles.cardStack}>
                  {sectionEntries.map(([key, section]) => (
                    <article key={key} className={styles.itemCard}>
                      <div className={styles.cardToolbar}>
                        <strong>{key}</strong>
                      </div>
                      <div className={styles.grid}>
                        <Field label="Index" value={section.index} onChange={(value) => updateContent((draft) => { draft.sections[key].index = value; })} />
                        <Field label="Eyebrow" value={section.eyebrow} onChange={(value) => updateContent((draft) => { draft.sections[key].eyebrow = value; })} />
                        <Field className={styles.fullWidth} label="Title" value={section.title} onChange={(value) => updateContent((draft) => { draft.sections[key].title = value; })} />
                        <Field className={styles.fullWidth} label="Description" multiline rows={3} value={section.description ?? ""} onChange={(value) => updateContent((draft) => { draft.sections[key].description = value; })} />
                        <Field className={styles.fullWidth} label="Guide" multiline rows={2} value={section.guide ?? ""} onChange={(value) => updateContent((draft) => { draft.sections[key].guide = value; })} />
                        {key === "about" ? (
                          <>
                            <Field
                              className={styles.fullWidth}
                              label="Bio"
                              multiline
                              rows={5}
                              value={(section.bio ?? []).join("\n")}
                              onChange={(value) =>
                                updateContent((draft) => {
                                  draft.sections.about.bio = value
                                    .split("\n")
                                    .map((item) => item.trim())
                                    .filter(Boolean);
                                })
                              }
                            />

                            <div className={styles.subsection}>
                              <div className={styles.subsectionHeader}>
                                <h3>Themes</h3>
                                <button
                                  className={styles.smallButton}
                                  type="button"
                                  onClick={() =>
                                    updateContent((draft) => {
                                      draft.sections.about.themes = draft.sections.about.themes ?? [];
                                      draft.sections.about.themes.push({ title: "", items: [] });
                                    })
                                  }
                                >
                                  Add Theme
                                </button>
                              </div>

                              <div className={styles.cardStack}>
                                {(content.sections.about.themes ?? []).map((theme, themeIndex) => (
                                  <article key={`about-theme-${themeIndex}`} className={styles.itemCard}>
                                    <div className={styles.cardToolbar}>
                                      <strong>Theme {themeIndex + 1}</strong>
                                      <button
                                        className={styles.deleteButton}
                                        type="button"
                                        onClick={() =>
                                          updateContent((draft) => {
                                            draft.sections.about.themes?.splice(themeIndex, 1);
                                          })
                                        }
                                      >
                                        Remove
                                      </button>
                                    </div>
                                    <div className={styles.grid}>
                                      <Field label="Title" value={theme.title} onChange={(value) => updateContent((draft) => { draft.sections.about.themes![themeIndex].title = value; })} />
                                      <TagField
                                        className={styles.fullWidth}
                                        label="Items"
                                        items={theme.items}
                                        onChange={(items) => updateContent((draft) => { draft.sections.about.themes![themeIndex].items = items; })}
                                      />
                                    </div>
                                  </article>
                                ))}
                              </div>
                            </div>
                          </>
                        ) : null}
                      </div>
                    </article>
                  ))}
                </div>
              </SectionPanel>
            </div>
          ) : null}

          {activeView === "experiences" ? (
            <div className={styles.panelStack}>
              <SectionPanel
                title="Experiences"
                actions={
                  <button
                    className={styles.smallButton}
                    type="button"
                    onClick={() =>
                      updateContent((draft) => {
                        draft.experiences.push(createEmptyExperience());
                      })
                    }
                  >
                    Add Experience
                  </button>
                }
              >
                <div className={styles.cardStack}>
                  {content.experiences.map((experience, index) => (
                    <article key={`experience-${index}`} className={styles.itemCard}>
                      <div className={styles.cardToolbar}>
                        <strong>{experience.company || `Experience ${index + 1}`}</strong>
                        <button
                          className={styles.deleteButton}
                          type="button"
                          onClick={() =>
                            updateContent((draft) => {
                              draft.experiences.splice(index, 1);
                            })
                          }
                        >
                          Remove
                        </button>
                      </div>
                      <div className={styles.grid}>
                        <Field label="ID" value={experience.id} onChange={(value) => updateContent((draft) => { draft.experiences[index].id = value; })} />
                        <Field label="Role" value={experience.role} onChange={(value) => updateContent((draft) => { draft.experiences[index].role = value; })} />
                        <Field label="Company" value={experience.company} onChange={(value) => updateContent((draft) => { draft.experiences[index].company = value; })} />
                        <Field label="Company Note" value={experience.companyNote ?? ""} onChange={(value) => updateContent((draft) => { draft.experiences[index].companyNote = value; })} />
                        <Field label="Location" value={experience.location} onChange={(value) => updateContent((draft) => { draft.experiences[index].location = value; })} />
                        <PeriodPicker className={styles.fullWidth} label="Period" value={experience.period} onChange={(value) => updateContent((draft) => { draft.experiences[index].period = value; })} />
                        <TagField
                          className={styles.fullWidth}
                          label="Stack"
                          items={experience.stack}
                          onChange={(items) => updateContent((draft) => { draft.experiences[index].stack = items; })}
                        />
                        <EditableListField
                          className={styles.fullWidth}
                          label="Achievements"
                          items={experience.achievements}
                          addLabel="Add Achievement"
                          placeholder="Describe the achievement"
                          onChange={(items) => updateContent((draft) => { draft.experiences[index].achievements = items; })}
                        />
                      </div>
                    </article>
                  ))}
                </div>
              </SectionPanel>
            </div>
          ) : null}

          {activeView === "planning" ? <div className={styles.panelStack}>{planningShowcasePanel}</div> : null}

          {activeView === "projects" ? (
            <div className={styles.panelStack}>
              <SectionPanel
                title="Projects"
                actions={
                  <button
                    className={styles.smallButton}
                    type="button"
                    onClick={() => {
                      setExpandedProjectIndex(content.projects.length);
                      updateContent((draft) => {
                        draft.projects.push(createEmptyProject());
                      });
                    }}
                  >
                    Add Project
                  </button>
                }
              >
                <div className={styles.cardStack}>
                  {content.projects.map((project, index) => {
                    const isExpanded = expandedProjectIndex === index;

                    return (
                      <article
                        key={`project-${index}`}
                        className={`${styles.itemCard} ${styles.projectEditorCard} ${
                          isExpanded ? styles.projectEditorCardExpanded : ""
                        }`}
                      >
                        <div className={styles.projectEditorHeader}>
                          <div className={styles.projectEditorSummary}>
                            <div className={styles.projectEditorSummaryTop}>
                              <strong>{project.name || `Project ${index + 1}`}</strong>
                              <span>{project.id || "No ID yet"}</span>
                            </div>
                            <div className={styles.projectEditorMeta}>
                              <span>{project.category || "No category"}</span>
                              <span>{project.period || "No period"}</span>
                              <span>{project.status || "No status"}</span>
                            </div>
                            {project.tagline ? (
                              <p className={styles.projectEditorTagline}>{project.tagline}</p>
                            ) : null}
                          </div>

                          <div className={styles.cardToolbarActions}>
                            <button
                              className={styles.smallButton}
                              type="button"
                              onClick={() =>
                                setExpandedProjectIndex((current) =>
                                  current === index ? null : index
                                )
                              }
                            >
                              {isExpanded ? "Collapse" : "Expand"}
                            </button>
                            <button
                              className={styles.smallButton}
                              type="button"
                              disabled={index === 0}
                              onClick={() => {
                                moveExpandedProjectIndex(index, index - 1);
                                updateContent((draft) => {
                                  draft.projects = moveItem(draft.projects, index, index - 1);
                                });
                              }}
                            >
                              Up
                            </button>
                            <button
                              className={styles.smallButton}
                              type="button"
                              disabled={index === content.projects.length - 1}
                              onClick={() => {
                                moveExpandedProjectIndex(index, index + 1);
                                updateContent((draft) => {
                                  draft.projects = moveItem(draft.projects, index, index + 1);
                                });
                              }}
                            >
                              Down
                            </button>
                            <button
                              className={styles.deleteButton}
                              type="button"
                              onClick={() => {
                                setExpandedProjectIndex((current) => {
                                  if (current === null) {
                                    return current;
                                  }

                                  if (current === index) {
                                    return null;
                                  }

                                  return current > index ? current - 1 : current;
                                });
                                updateContent((draft) => {
                                  draft.projects.splice(index, 1);
                                });
                              }}
                            >
                              Remove
                            </button>
                          </div>
                        </div>

                        {isExpanded ? (
                          <>
                            <div className={styles.subsection}>
                              <div className={styles.subsectionHeader}>
                                <h3>Core Project Details</h3>
                              </div>

                              <div className={styles.grid}>
                                <Field label="ID" value={project.id} onChange={(value) => updateContent((draft) => { draft.projects[index].id = value; })} />
                                <Field label="Name" value={project.name} onChange={(value) => updateContent((draft) => { draft.projects[index].name = value; })} />
                                <Field label="Category" value={project.category} onChange={(value) => updateContent((draft) => { draft.projects[index].category = value; })} />
                                <PeriodPicker className={styles.fullWidth} label="Period" value={project.period} onChange={(value) => updateContent((draft) => { draft.projects[index].period = value; })} />
                                <Field label="Preview Eyebrow" value={project.galleryEyebrow ?? ""} onChange={(value) => updateContent((draft) => { draft.projects[index].galleryEyebrow = value; })} />
                                <Field className={styles.fullWidth} label="Tagline" multiline rows={3} value={project.tagline} onChange={(value) => updateContent((draft) => { draft.projects[index].tagline = value; })} />
                                <Field label="Role" value={project.role} onChange={(value) => updateContent((draft) => { draft.projects[index].role = value; })} />
                                <Field label="Collaboration" value={project.collaboration} onChange={(value) => updateContent((draft) => { draft.projects[index].collaboration = value; })} />
                                <Field label="Status" value={project.status} onChange={(value) => updateContent((draft) => { draft.projects[index].status = value; })} />
                                <Field className={styles.fullWidth} label="Summary" multiline rows={4} value={project.summary} onChange={(value) => updateContent((draft) => { draft.projects[index].summary = value; })} />
                                <TagField className={styles.fullWidth} label="Highlights" items={project.highlights} placeholder="Add highlight and press Enter" onChange={(items) => updateContent((draft) => { draft.projects[index].highlights = items; })} />
                                <TagField className={styles.fullWidth} label="Outcomes" items={project.outcomes} placeholder="Add outcome and press Enter" onChange={(items) => updateContent((draft) => { draft.projects[index].outcomes = items; })} />
                                <TagField className={styles.fullWidth} label="Technology" items={project.technology} placeholder="Add technology and press Enter" onChange={(items) => updateContent((draft) => { draft.projects[index].technology = items; })} />
                              </div>
                            </div>

                            <div className={styles.subsection}>
                              <div className={styles.subsectionHeader}>
                                <h3>Project Links</h3>
                                <button
                                  className={styles.smallButton}
                                  type="button"
                                  onClick={() =>
                                    updateContent((draft) => {
                                      draft.projects[index].links = draft.projects[index].links ?? [];
                                      draft.projects[index].links.push(createEmptyProjectLink());
                                    })
                                  }
                                >
                                  Add Link
                                </button>
                              </div>

                              <div className={styles.cardStack}>
                                {project.links.length ? (
                                  project.links.map((link, linkIndex) => {
                                    const projectLinkKind = inferProjectLinkKind(link);

                                    return (
                                      <article
                                        key={`project-link-${index}-${linkIndex}`}
                                        className={styles.itemCard}
                                      >
                                        <div className={styles.cardToolbar}>
                                          <strong>{getProjectLinkLabel(projectLinkKind)}</strong>
                                          <div className={styles.cardToolbarActions}>
                                            <button
                                              className={styles.smallButton}
                                              type="button"
                                              disabled={linkIndex === 0}
                                              onClick={() =>
                                                updateContent((draft) => {
                                                  draft.projects[index].links = moveItem(
                                                    draft.projects[index].links,
                                                    linkIndex,
                                                    linkIndex - 1
                                                  );
                                                })
                                              }
                                            >
                                              Up
                                            </button>
                                            <button
                                              className={styles.smallButton}
                                              type="button"
                                              disabled={linkIndex === project.links.length - 1}
                                              onClick={() =>
                                                updateContent((draft) => {
                                                  draft.projects[index].links = moveItem(
                                                    draft.projects[index].links,
                                                    linkIndex,
                                                    linkIndex + 1
                                                  );
                                                })
                                              }
                                            >
                                              Down
                                            </button>
                                            <button
                                              className={styles.deleteButton}
                                              type="button"
                                              onClick={() =>
                                                updateContent((draft) => {
                                                  draft.projects[index].links.splice(linkIndex, 1);
                                                })
                                              }
                                            >
                                              Remove
                                            </button>
                                          </div>
                                        </div>

                                        <div className={styles.grid}>
                                          <SelectField
                                            label="Type"
                                            value={projectLinkKind}
                                            options={PROJECT_LINK_KIND_OPTIONS}
                                            onChange={(value) =>
                                              updateContent((draft) => {
                                                draft.projects[index].links[linkIndex] =
                                                  normalizeProjectLink({
                                                    ...draft.projects[index].links[linkIndex],
                                                    kind: value as ProjectLinkKind
                                                  });
                                              })
                                            }
                                          />
                                          <Field
                                            className={styles.fullWidth}
                                            label="URL"
                                            value={link.href}
                                            placeholder="https://..."
                                            onChange={(value) =>
                                              updateContent((draft) => {
                                                draft.projects[index].links[linkIndex] =
                                                  normalizeProjectLink({
                                                    ...draft.projects[index].links[linkIndex],
                                                    href: value
                                                  });
                                              })
                                            }
                                          />
                                          <label className={styles.field}>
                                            <span>Button Label</span>
                                            <input
                                              type="text"
                                              value={getProjectLinkLabel(projectLinkKind)}
                                              readOnly
                                            />
                                          </label>
                                        </div>
                                      </article>
                                    );
                                  })
                                ) : (
                                  <p className={styles.status}>No project links added yet.</p>
                                )}
                              </div>
                            </div>

                            <div className={styles.subsection}>
                              <div className={styles.subsectionHeader}>
                                <h3>Project Images</h3>
                                <div className={styles.cardToolbarActions}>
                                  <label className={styles.smallButton}>
                                    <span>
                                      {uploadingProjectId === (project.id || `project-${index}`)
                                        ? "Uploading..."
                                        : "Upload Images"}
                                    </span>
                                    <input
                                      type="file"
                                      accept="image/*"
                                      multiple
                                      hidden
                                      disabled={uploadingProjectId === (project.id || `project-${index}`)}
                                      onChange={(event) => void handleProjectImageFileChange(index, event)}
                                    />
                                  </label>
                                </div>
                              </div>

                              <div className={styles.cardStack}>
                                {getProjectImages(project).map((item, imageIndex) => (
                                  <article
                                    key={`project-image-${index}-${imageIndex}`}
                                    className={styles.itemCard}
                                  >
                                    <div className={styles.cardToolbar}>
                                      <strong>{item.title || `Project Image ${imageIndex + 1}`}</strong>
                                      <div className={styles.cardToolbarActions}>
                                        <button
                                          className={styles.smallButton}
                                          type="button"
                                          disabled={imageIndex === 0}
                                          onClick={() =>
                                            updateContent((draft) => {
                                              const items =
                                                draft.projects[index].images ??
                                                draft.projects[index].gallery ??
                                                [];
                                              draft.projects[index].images = moveItem(
                                                items,
                                                imageIndex,
                                                imageIndex - 1
                                              );
                                            })
                                          }
                                        >
                                          Up
                                        </button>
                                        <button
                                          className={styles.smallButton}
                                          type="button"
                                          disabled={imageIndex === getProjectImages(project).length - 1}
                                          onClick={() =>
                                            updateContent((draft) => {
                                              const items =
                                                draft.projects[index].images ??
                                                draft.projects[index].gallery ??
                                                [];
                                              draft.projects[index].images = moveItem(
                                                items,
                                                imageIndex,
                                                imageIndex + 1
                                              );
                                            })
                                          }
                                        >
                                          Down
                                        </button>
                                        <button
                                          className={styles.deleteButton}
                                          type="button"
                                          onClick={() =>
                                            updateContent((draft) => {
                                              draft.projects[index].images =
                                                draft.projects[index].images ??
                                                draft.projects[index].gallery ??
                                                [];
                                              draft.projects[index].images?.splice(imageIndex, 1);
                                            })
                                          }
                                        >
                                          Remove
                                        </button>
                                      </div>
                                    </div>

                                    <div className={styles.grid}>
                                      <Field
                                        label="Name"
                                        value={item.title}
                                        onChange={(value) =>
                                          updateContent((draft) => {
                                            draft.projects[index].images =
                                              draft.projects[index].images ??
                                              draft.projects[index].gallery ??
                                              [];
                                            draft.projects[index].images![imageIndex].title = value;
                                          })
                                        }
                                      />
                                      <Field
                                        label="Alt"
                                        value={item.alt}
                                        onChange={(value) =>
                                          updateContent((draft) => {
                                            draft.projects[index].images =
                                              draft.projects[index].images ??
                                              draft.projects[index].gallery ??
                                              [];
                                            draft.projects[index].images![imageIndex].alt = value;
                                          })
                                        }
                                      />
                                      <label className={`${styles.field} ${styles.fullWidth}`}>
                                        <span>Uploaded File</span>
                                        <input type="text" value={item.src} readOnly />
                                      </label>
                                    </div>
                                  </article>
                                ))}
                              </div>
                            </div>

                            <div className={styles.subsection}>
                              <div className={styles.subsectionHeader}>
                                <h3>Architecture Images</h3>
                                <button
                                  className={styles.smallButton}
                                  type="button"
                                  onClick={() =>
                                    updateContent((draft) => {
                                      draft.projects[index].architectureGallery =
                                        draft.projects[index].architectureGallery ?? [];
                                      draft.projects[index].architectureGallery?.push(
                                        createEmptyProjectGalleryItem()
                                      );
                                    })
                                  }
                                >
                                  Add Image
                                </button>
                              </div>

                              <div className={styles.cardStack}>
                                {(project.architectureGallery ?? []).map((item, imageIndex) => (
                                  <article
                                    key={`project-architecture-${index}-${imageIndex}`}
                                    className={styles.itemCard}
                                  >
                                    <div className={styles.cardToolbar}>
                                      <strong>{item.title || `Architecture Image ${imageIndex + 1}`}</strong>
                                      <div className={styles.cardToolbarActions}>
                                        <button
                                          className={styles.smallButton}
                                          type="button"
                                          disabled={imageIndex === 0}
                                          onClick={() =>
                                            updateContent((draft) => {
                                              const items = draft.projects[index].architectureGallery ?? [];
                                              draft.projects[index].architectureGallery = moveItem(
                                                items,
                                                imageIndex,
                                                imageIndex - 1
                                              );
                                            })
                                          }
                                        >
                                          Up
                                        </button>
                                        <button
                                          className={styles.smallButton}
                                          type="button"
                                          disabled={
                                            imageIndex ===
                                            (project.architectureGallery?.length ?? 0) - 1
                                          }
                                          onClick={() =>
                                            updateContent((draft) => {
                                              const items = draft.projects[index].architectureGallery ?? [];
                                              draft.projects[index].architectureGallery = moveItem(
                                                items,
                                                imageIndex,
                                                imageIndex + 1
                                              );
                                            })
                                          }
                                        >
                                          Down
                                        </button>
                                        <button
                                          className={styles.deleteButton}
                                          type="button"
                                          onClick={() =>
                                            updateContent((draft) => {
                                              draft.projects[index].architectureGallery?.splice(
                                                imageIndex,
                                                1
                                              );
                                            })
                                          }
                                        >
                                          Remove
                                        </button>
                                      </div>
                                    </div>

                                    <div className={styles.grid}>
                                      <Field
                                        label="Name"
                                        value={item.title}
                                        onChange={(value) =>
                                          updateContent((draft) => {
                                            draft.projects[index].architectureGallery![imageIndex].title =
                                              value;
                                          })
                                        }
                                      />
                                      <Field
                                        label="Alt"
                                        value={item.alt}
                                        onChange={(value) =>
                                          updateContent((draft) => {
                                            draft.projects[index].architectureGallery![imageIndex].alt =
                                              value;
                                          })
                                        }
                                      />
                                      <Field
                                        className={styles.fullWidth}
                                        label="Image Src"
                                        value={item.src}
                                        onChange={(value) =>
                                          updateContent((draft) => {
                                            draft.projects[index].architectureGallery![imageIndex].src =
                                              value;
                                          })
                                        }
                                      />
                                    </div>
                                  </article>
                                ))}
                              </div>
                            </div>
                          </>
                        ) : null}
                      </article>
                    );
                  })}
                </div>
              </SectionPanel>
            </div>
          ) : null}

          {activeView === "skill-groups" ? (
            <div className={styles.panelStack}>
              <SectionPanel
                title="Themes"
                actions={
                  <button
                    className={styles.smallButton}
                    type="button"
                    onClick={() =>
                      updateContent((draft) => {
                        if (!draft.profile.skillGroups) {
                          draft.profile.skillGroups = [];
                        }
                        draft.profile.skillGroups.push(createEmptySkillGroup());
                      })
                    }
                  >
                    Add Theme
                  </button>
                }
              >
                <div className={styles.cardStack}>
                  {(content.profile.skillGroups || []).map((group, index) => (
                    <article key={`skill-group-${index}`} className={styles.itemCard}>
                      <div className={styles.cardToolbar}>
                        <strong>{group.category || `Theme ${index + 1}`}</strong>
                        <button
                          className={styles.deleteButton}
                          type="button"
                          onClick={() =>
                            updateContent((draft) => {
                              draft.profile.skillGroups.splice(index, 1);
                            })
                          }
                        >
                          Remove
                        </button>
                      </div>
                      <div className={styles.grid}>
                        <Field label="Title" value={group.category} onChange={(value) => updateContent((draft) => { draft.profile.skillGroups[index].category = value; })} />
                        <TagField className={styles.fullWidth} label="Items" items={group.items} placeholder="Add item and press Enter" onChange={(items) => updateContent((draft) => { draft.profile.skillGroups[index].items = items; })} />
                      </div>
                    </article>
                  ))}
                </div>
              </SectionPanel>
            </div>
          ) : null}

          {activeView === "education" ? (
            <div className={styles.panelStack}>
              <SectionPanel
                title="Education"
                actions={
                  <button
                    className={styles.smallButton}
                    type="button"
                    onClick={() =>
                      updateContent((draft) => {
                        draft.education.push(createEmptyEducation());
                      })
                    }
                  >
                    Add Education
                  </button>
                }
              >
                <div className={styles.cardStack}>
                  {content.education.map((entry, index) => (
                    <article key={`education-${index}`} className={styles.itemCard}>
                      <div className={styles.cardToolbar}>
                        <strong>{entry.degree || `Education ${index + 1}`}</strong>
                        <button
                          className={styles.deleteButton}
                          type="button"
                          onClick={() =>
                            updateContent((draft) => {
                              draft.education.splice(index, 1);
                            })
                          }
                        >
                          Remove
                        </button>
                      </div>
                      <div className={styles.grid}>
                        <Field label="Degree" value={entry.degree} onChange={(value) => updateContent((draft) => { draft.education[index].degree = value; })} />
                        <Field label="Institution" value={entry.institution} onChange={(value) => updateContent((draft) => { draft.education[index].institution = value; })} />
                      </div>
                    </article>
                  ))}
                </div>
              </SectionPanel>
            </div>
          ) : null}

          {activeView === "json" ? (
            <div className={styles.panelStack}>
              <SectionPanel title="Full Site Content JSON">
                <label className={styles.jsonField}>
                  <span>Raw JSON</span>
                  <textarea value={rawJson} onChange={(event) => setRawJson(event.target.value)} rows={32} />
                </label>
              </SectionPanel>
            </div>
          ) : null}
        </section>
      </div>
    </main>
  );
}
