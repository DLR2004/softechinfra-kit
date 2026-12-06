// Softech product UI kit v1.1. Copy this folder into a demo (e.g. src/kit/), import theme.css in globals.css, then:
//   import { AppShell, Button, Table, DemoFrame } from "@/kit";
// Every part is also importable from its own file.

export { cn } from "./lib/cn";
export { ACCENT_PRESETS, applyAccent, deriveAccent, accentReport, contrast, type AccentShades, type AccentPreset } from "./lib/accent";
export { createDemoState, resetDemo } from "./lib/demo-state";
export { toast, type ToastItem, type ToastTone } from "./lib/toast";
export { startTour, endTour, goToStep, useTourState, type Tour, type TourStep } from "./lib/tours";

// App parts
export { AppShell, TopBarButton, type NavGroup, type NavItem } from "./ui/AppShell";
export { PageHeader } from "./ui/PageHeader";
export { Button, ButtonLink, buttonClass, type ButtonVariant, type ButtonSize } from "./ui/Button";
export { Badge, Chip, StatusDot, Avatar, type Tone } from "./ui/Badge";
export { Segmented, Tabs } from "./ui/Segmented";
export { Card, IconTile } from "./ui/Card";
export { StatTile, Delta, Sparkline, FluidSparkline, Roll, useInView, useReducedMotion } from "./ui/StatTile";
export { Table, type Column } from "./ui/Table";
export { Sheet, SheetLayout, type SheetSide } from "./ui/Sheet";
export { Toaster, ToastView } from "./ui/Toast";
export { Field, Input, SearchInput, Select, Textarea, Checkbox, Switch } from "./ui/Field";
export { Timeline, Progress, type TimelineItem } from "./ui/Timeline";
export { EmptyState } from "./ui/EmptyState";
export { Skeleton, SkeletonText, Spinner } from "./ui/Skeleton";

// Documentation pages: help centres, guides, API references, release notes
export { DocsShell, type DocsPage, type DocsNavGroup, type TocItem } from "./docs/DocsShell";
export { Breadcrumbs, PrevNext, Feedback, type DocsLink } from "./docs/DocsNav";
export { DocSearch, openDocSearch, type DocSearchItem } from "./docs/DocSearch";
export { Prose, Heading, DocsHeader, slugify, textOf } from "./docs/Prose";
export { Callout, type CalloutTone } from "./docs/Callout";
export { Steps, Step } from "./docs/Steps";
export { CodeBlock } from "./docs/CodeBlock";
export { CopyButton, copyText } from "./docs/CopyButton";
export { Kbd } from "./docs/Kbd";
export { Figure, type FigureMarker } from "./docs/Figure";
export { Endpoint, ParamTable, type HttpMethod, type Param } from "./docs/Endpoint";
export { ChangelogEntry, type ChangeKind } from "./docs/ChangelogEntry";

// Honest-demo pieces
export { DemoFrame, useDemoAccent } from "./demo/DemoFrame";
export { ConceptBar } from "./demo/ConceptBar";
export { DemoControls, DemoControlsPanel, type DemoJump, type DemoToggle } from "./demo/DemoControls";
export { TourGuide, TourCard } from "./demo/TourGuide";
export { TourList } from "./demo/TourList";
export { AssistantPanel, openAssistant, type AssistantExample, type AssistantReply } from "./demo/AssistantPanel";
export { SampleTag, DemoTag, TheirDataTag, SampleNote } from "./demo/Honesty";
export { TurnMark } from "./demo/TurnMark";
