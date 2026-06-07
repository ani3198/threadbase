from __future__ import annotations

import argparse
from dataclasses import dataclass
from pathlib import Path
from typing import Iterable

from PIL import Image, ImageDraw, ImageFont


WIDTH = 1200
HEIGHT = 780

BG = "#081018"
PANEL = "#121d33"
PANEL_EDGE = "#314664"
TITLE = "#a7b3c7"
TEXT = "#e8eef9"
GREEN = "#4ade80"
BADGE = "#0f3f2f"
BADGE_EDGE = "#1a7f50"
BADGE_TEXT = "#d9ffe9"
CALLOUT_BG = "#0f172a"
CALLOUT_EDGE = "#2f4768"
CALLOUT_TEXT = "#dce8f8"
HIGHLIGHT_FILL = "#172554"

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_OUTPUT = ROOT / "assets" / "threadbase-demo-linkedin.gif"
DEFAULT_REPOS = [ROOT]

MONO_FONT_PATH = "/System/Library/Fonts/Monaco.ttf"
SANS_FONT_PATH = "/System/Library/Fonts/SFNS.ttf"

MONO = ImageFont.truetype(MONO_FONT_PATH, 20)
MONO_BOLD = ImageFont.truetype(MONO_FONT_PATH, 21)
SANS = ImageFont.truetype(SANS_FONT_PATH, 22)
SANS_SMALL = ImageFont.truetype(SANS_FONT_PATH, 17)
SANS_BADGE = ImageFont.truetype(SANS_FONT_PATH, 19)


@dataclass
class Highlight:
    start_line: int
    end_line: int
    label: str
    color: str


@dataclass
class FrameSpec:
    lines: list[str]
    badge: str
    footer: list[str]
    duration: int
    highlights: list[Highlight]


def rounded_box(draw: ImageDraw.ImageDraw, box: tuple[int, int, int, int], fill: str, outline: str, radius: int) -> None:
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=2)


def text_width(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.FreeTypeFont) -> int:
    left, _, right, _ = draw.textbbox((0, 0), text, font=font)
    return right - left


def parse_frontmatter(markdown: str) -> tuple[dict[str, str], list[str]]:
    lines = markdown.splitlines()
    if len(lines) >= 3 and lines[0].strip() == "---":
        end = 1
        while end < len(lines) and lines[end].strip() != "---":
            end += 1
        meta: dict[str, str] = {}
        for line in lines[1:end]:
            if ":" in line:
                key, value = line.split(":", 1)
                meta[key.strip()] = value.strip()
        return meta, lines[end + 1 :]
    return {}, lines


def extract_section(lines: list[str], heading: str) -> list[str]:
    marker = f"## {heading}"
    start = None
    for idx, line in enumerate(lines):
        if line.strip() == marker:
            start = idx + 1
            break
    if start is None:
        return []
    out: list[str] = []
    for line in lines[start:]:
        if line.startswith("## "):
            break
        stripped = line.strip()
        if stripped:
            out.append(stripped)
    return out


def shorten(text: str, limit: int) -> str:
    if len(text) <= limit:
        return text
    return text[: limit - 1].rstrip() + "…"


def item_or(items: list[str], index: int, fallback: str) -> str:
    return items[index] if len(items) > index else fallback


def collect_repo_data(repo_path: Path) -> dict[str, object]:
    context_path = repo_path / ".ai" / "generated" / "context.md"
    context_text = context_path.read_text(encoding="utf8")
    meta, body_lines = parse_frontmatter(context_text)

    memory_files = sorted((repo_path / ".ai" / "memory").glob("*/*.md"))
    change_files = sorted((repo_path / ".ai" / "memory" / "changes").glob("*.md"))
    decision_files = sorted((repo_path / ".ai" / "memory" / "decisions").glob("*.md"))

    architecture = [
        shorten(line[2:].strip() if line.startswith("- ") else line, 86)
        for line in extract_section(body_lines, "Architecture")[:4]
    ]
    recent_changes = [
        shorten(line[2:].strip() if line.startswith("- ") else line, 86)
        for line in extract_section(body_lines, "Recent Changes")[:4]
    ]
    current_state = [
        shorten(line[2:].strip() if line.startswith("- ") else line, 86)
        for line in extract_section(body_lines, "Current State")[:3]
    ]
    decisions = [
        shorten(line[2:].strip() if line.startswith("- ") else line, 86)
        for line in extract_section(body_lines, "Important Decisions")[:3]
    ]

    change_meta, _ = parse_frontmatter(change_files[0].read_text(encoding="utf8")) if change_files else ({}, [])
    latest_change_meta, _ = parse_frontmatter(change_files[-1].read_text(encoding="utf8")) if change_files else ({}, [])
    latest_decision_meta, _ = parse_frontmatter(decision_files[-1].read_text(encoding="utf8")) if decision_files else ({}, [])

    latest_files = [path.name for path in change_files[-5:]]
    latest_decision_files = [path.name for path in decision_files[-3:]]

    return {
        "repo_name": repo_path.name,
        "repo_path": repo_path,
        "generated_at": meta.get("generated_at", ""),
        "source_file_count": meta.get("source_file_count", str(len(memory_files))),
        "architecture": architecture,
        "recent_changes": recent_changes,
        "current_state": current_state,
        "decisions": decisions,
        "first_change_summary": shorten(change_meta.get("summary", ""), 98),
        "latest_change_summary": shorten(latest_change_meta.get("summary", ""), 98),
        "latest_decision_summary": shorten(latest_decision_meta.get("summary", ""), 98),
        "latest_change_file": latest_files[-1] if latest_files else "",
        "latest_decision_file": latest_decision_files[-1] if latest_decision_files else "",
        "latest_files": latest_files,
        "latest_decision_files": latest_decision_files,
        "memory_count": len(memory_files),
    }


def make_badge(draw: ImageDraw.ImageDraw, x: int, y: int, text: str) -> None:
    pad_x = 18
    pad_y = 10
    width = text_width(draw, text, SANS_BADGE) + pad_x * 2
    height = 40
    rounded_box(draw, (x, y, x + width, y + height), BADGE, BADGE_EDGE, 20)
    draw.text((x + pad_x, y + pad_y - 1), text, font=SANS_BADGE, fill=BADGE_TEXT)


def make_footer_tags(draw: ImageDraw.ImageDraw, tags: Iterable[str]) -> None:
    x = 70
    y = HEIGHT - 82
    gap = 12
    for tag in tags:
        width = text_width(draw, tag, SANS_SMALL) + 24
        rounded_box(draw, (x, y, x + width, y + 32), CALLOUT_BG, CALLOUT_EDGE, 16)
        draw.text((x + 12, y + 8), tag, font=SANS_SMALL, fill=CALLOUT_TEXT)
        x += width + gap


def render_frame(title: str, frame: FrameSpec) -> Image.Image:
    img = Image.new("RGB", (WIDTH, HEIGHT), BG)
    draw = ImageDraw.Draw(img)

    panel = (40, 42, WIDTH - 40, HEIGHT - 92)
    rounded_box(draw, panel, PANEL, PANEL_EDGE, 22)

    for idx, color in enumerate(("#ff7b72", "#ffd33d", "#56d364")):
        cx = 80 + idx * 26
        draw.ellipse((cx - 8, 68 - 8, cx + 8, 68 + 8), fill=color)
    draw.text((172, 56), title, font=SANS, fill=TITLE)

    content_x = 80
    content_y = 126
    line_h = 34

    for idx, line in enumerate(frame.lines):
        y = content_y + idx * line_h
        is_command = line.startswith("$ ")
        font = MONO_BOLD if is_command else MONO
        color = GREEN if is_command else TEXT
        draw.text((content_x, y), line, font=font, fill=color)

    for highlight in frame.highlights:
        top = content_y + highlight.start_line * line_h - 8
        bottom = content_y + highlight.end_line * line_h + 24
        box = (content_x - 14, top, WIDTH - 274, bottom)
        rounded_box(draw, box, HIGHLIGHT_FILL, highlight.color, 16)
        for line_index in range(highlight.start_line, highlight.end_line + 1):
            line = frame.lines[line_index]
            y = content_y + line_index * line_h
            is_command = line.startswith("$ ")
            font = MONO_BOLD if is_command else MONO
            color = GREEN if is_command else TEXT
            draw.text((content_x, y), line, font=font, fill=color)
        label_w = text_width(draw, highlight.label, SANS_SMALL) + 28
        label_box = (935, top + 8, 935 + label_w, top + 38)
        rounded_box(draw, label_box, CALLOUT_BG, highlight.color, 15)
        draw.text((label_box[0] + 14, label_box[1] + 7), highlight.label, font=SANS_SMALL, fill=CALLOUT_TEXT)

    make_badge(draw, WIDTH - 260, 58, frame.badge)
    make_footer_tags(draw, frame.footer)
    return img


def build_repo_frames(repo: dict[str, object]) -> list[FrameSpec]:
    memory_count = repo["memory_count"]
    if memory_count == 0:
        return [
            FrameSpec(
                lines=[
                    "$ sed -n '1,16p' .ai/generated/context.md",
                    "---",
                    f"generated_at: {repo['generated_at']}",
                    f"source_file_count: {repo['source_file_count']}",
                    "---",
                    "## Architecture",
                    f"- {item_or(repo['architecture'], 0, 'Architecture is inferred from the repo itself.')}",
                    f"- {item_or(repo['architecture'], 1, 'Threadbase can generate useful context before memory exists.')}",
                    "",
                    "## Current State",
                    f"- {item_or(repo['current_state'], 0, 'Day-one context comes from code + config instead of manual notes.')}",
                ],
                badge="Works on day one",
                footer=[repo["repo_name"], "No memory files yet"],
                duration=1900,
                highlights=[
                    Highlight(2, 3, "bootstrapped from repo scan", "#5cc8ff"),
                    Highlight(5, 9, "useful before memory exists", "#4f8cff"),
                ],
            ),
        ]

    return [
        FrameSpec(
            lines=[
                "$ ls .ai/memory -R",
                *[f"./changes/{name}" for name in repo["latest_files"][:1]],
                *[f"./decisions/{name}" for name in repo["latest_decision_files"][:1]],
                "",
                f"$ sed -n '1,7p' .ai/memory/decisions/{repo['latest_decision_file']}",
                f"summary: {repo['latest_decision_summary']}",
                "",
                f"$ sed -n '1,7p' .ai/memory/changes/{repo['latest_change_file']}",
                f"summary: {repo['latest_change_summary']}",
            ],
            badge="Real memory files",
            footer=[repo["repo_name"], f"{memory_count} source-of-truth files"],
            duration=2200,
            highlights=[
                Highlight(1, 2, "small auditable files", "#4f8cff"),
                Highlight(4, 5, "decision captured in repo", "#5cc8ff"),
                Highlight(7, 8, "change captured in repo", "#4f8cff"),
            ],
        ),
        FrameSpec(
            lines=[
                "$ sed -n '1,18p' .ai/generated/context.md",
                "---",
                f"generated_at: {repo['generated_at']}",
                f"source_file_count: {repo['source_file_count']}",
                "---",
                "## Recent Changes",
                f"- {item_or(repo['recent_changes'], 0, repo['latest_change_summary'])}",
                "",
                "## Important Decisions",
                f"- {item_or(repo['decisions'], 0, repo['latest_decision_summary'])}",
            ],
            badge="Context stays derived",
            footer=[repo["repo_name"], "No manual sync"],
            duration=2100,
            highlights=[
                Highlight(2, 3, "generated from memory", "#5cc8ff"),
                Highlight(5, 8, "what the next agent sees", "#4f8cff"),
            ],
        ),
    ]


def build_frames(repos: list[dict[str, object]]) -> tuple[list[Image.Image], list[int]]:
    frame_specs: list[tuple[str, FrameSpec]] = [
        (
            "Threadbase · setup",
            FrameSpec(
                lines=[
                    "$ threadbase init",
                    "",
                    "Created:",
                    ".ai/generated/context.md",
                    ".ai/memory/{changes,decisions,issues,requirements}",
                    "AGENTS.md  CLAUDE.md  GEMINI.md",
                    ".github/copilot-instructions.md",
                ],
                badge="Setup once",
                footer=["Run once in the repo", "Then agents use the same memory"],
                duration=1700,
                highlights=[
                    Highlight(0, 0, "one-time init", "#4f8cff"),
                    Highlight(2, 5, "shared memory + adapters", "#5cc8ff"),
                ],
            ),
        )
    ]
    for repo in repos:
        title = f"{repo['repo_name']} · threadbase demo"
        for spec in build_repo_frames(repo):
            frame_specs.append((title, spec))

    summary = FrameSpec(
        lines=[
            "$ threadbase init",
            "",
            "- Claude can reason through a change",
            "- Codex can implement it later",
            "- Cursor or a teammate can pick it up",
            "- same repo memory across all of them",
            "",
            "the repo remembers, not the chat thread",
        ],
        badge="Same workflow everywhere",
        footer=["Agent-agnostic", "Shared across the team"],
        duration=2500,
        highlights=[
            Highlight(2, 5, "shared team + agent context", "#4f8cff"),
            Highlight(7, 7, "core idea", "#5cc8ff"),
        ],
    )
    frame_specs.append(("Threadbase · cross-repo demo", summary))

    rendered = [render_frame(title, frame) for title, frame in frame_specs]
    durations = [frame.duration for _, frame in frame_specs]
    return rendered, durations


def main() -> None:
    parser = argparse.ArgumentParser(description="Render an annotated LinkedIn demo GIF for Threadbase.")
    parser.add_argument(
        "--repo-path",
        action="append",
        default=None,
        help="Path to a repo that already uses Threadbase. Repeat to build a combined demo.",
    )
    parser.add_argument("--output", default=str(DEFAULT_OUTPUT), help="Output GIF path.")
    args = parser.parse_args()

    repo_inputs = args.repo_path if args.repo_path else [str(path) for path in DEFAULT_REPOS]
    repo_paths = [Path(path).expanduser().resolve() for path in repo_inputs]
    output = Path(args.output).expanduser().resolve()

    repos = [collect_repo_data(path) for path in repo_paths]
    frames, durations = build_frames(repos)

    output.parent.mkdir(parents=True, exist_ok=True)
    frames[0].save(
        output,
        save_all=True,
        append_images=frames[1:],
        duration=durations,
        loop=0,
        disposal=2,
    )
    print(output)


if __name__ == "__main__":
    main()
