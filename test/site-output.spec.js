import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";

const page = readFileSync(new URL("../docs/index.html", import.meta.url), "utf8");
const styles = readFileSync(new URL("../docs/styles.css", import.meta.url), "utf8");
const themeScript = readFileSync(new URL("../docs/theme.js", import.meta.url), "utf8");

describe("vanilla portfolio site", () => {
  it("renders the portfolio sections, resume details, and contact links", () => {
    for (const text of [
      "Lucas Arena",
      "ABOUT ME",
      "Experience",
      "education",
      "Skills",
      "SQL",
      "Python",
      "HTML",
      "JavaScript",
      "CSS",
      "Git &amp; version control",
      "Copilot",
      "AI prompting",
      "Microsoft Word",
      "Microsoft Excel",
      "Microsoft Access",
      "Microsoft PowerPoint",
      "Contact Me",
      "lucasa4585@gmail.com",
      "github.com/lucasarena03",
      "linkedin.com/in/lucasarena-0a9239249",
    ]) {
      expect(page).toContain(text);
    }
  });

  it("uses only local static resources and includes the portfolio assets", () => {
    expect(page).not.toContain("_next/");
    expect(page).toContain("./styles.css");
    expect(page).toContain("./theme.js");
    expect(existsSync(new URL("../docs/assets/portfolio.png", import.meta.url))).toBe(true);
    expect(existsSync(new URL("../docs/assets/football_game.png", import.meta.url))).toBe(true);
    expect(existsSync(new URL("../docs/assets/endless_runner.png", import.meta.url))).toBe(true);
    expect(existsSync(new URL("../docs/assets/favicon.ico", import.meta.url))).toBe(true);
  });

  it("features the Endless Runner project with a description and repository link", () => {
    expect(page).toContain('aria-labelledby="endless-runner-title"');
    expect(page).toContain("A pixel-art endless runner built with Godot.");
    expect(page).toContain('href="https://github.com/lucasarena03/endless-runner"');
    expect(page).toContain("./assets/endless_runner.png");
  });

  it("keeps dark mode as a plain browser-side preference", () => {
    expect(page).toContain('id="theme-toggle"');
    expect(styles).toContain('.portfolio[data-theme="dark"]');
    expect(themeScript).toContain('localStorage.getItem("portfolio-theme")');
    expect(themeScript).toContain('localStorage.setItem("portfolio-theme", nextTheme)');
  });
});
