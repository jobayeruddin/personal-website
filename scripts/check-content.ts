#!/usr/bin/env node

import { readFileSync, readdirSync } from "fs";
import { join, resolve } from "path";
import { fileURLToPath } from "url";

const __dirname = resolve(fileURLToPath(import.meta.url), "..");
const CONTENT_DIR = resolve(__dirname, "../content");

function checkFile(filePath: string, fileName: string): string[] {
  const content = readFileSync(filePath, "utf-8");
  const issues: string[] = [];
  const lines = content.split("\n");

  lines.forEach((line, idx) => {
    const todoMatch = line.match(/TODO:\s*(.+)/);
    if (todoMatch) {
      issues.push(`${fileName}:${idx + 1}: ${todoMatch[1]}`);
    }
  });

  return issues;
}

function checkPublishedProjects(): string[] {
  const projectsPath = join(CONTENT_DIR, "projects.ts");
  const content = readFileSync(projectsPath, "utf-8");
  const issues: string[] = [];

  // Simple check for published projects with missing required fields
  const projectRegex = /published:\s*true/g;
  const matches = content.match(projectRegex) || [];

  if (matches.length > 0) {
    // Check each published project for unresolved fields
    const projectBlocks = content.split("published: true");
    projectBlocks.forEach((block, i) => {
      if (i === 0) return; // first block is before first match

      const checks = [
        { field: "permissionConfirmed: true", label: "permissionConfirmed" },
        { field: 'isClientWork: true', label: "isClientWork" },
        { field: 'stack: []', label: "empty stack" },
        { field: 'TODO:', label: "placeholder" },
      ];

      checks.forEach((check) => {
        if (block.includes(check.field)) {
          issues.push(`projects.ts: published project ${i}: ${check.label} unresolved`);
        }
      });
    });
  }

  return issues;
}

function main() {
  const args = process.argv.slice(2);
  const isRelease = args.includes("--release") || args.includes("-r");

  const contentFiles = readdirSync(CONTENT_DIR).filter((f) => f.endsWith(".ts"));
  let allIssues: string[] = [];

  contentFiles.forEach((file) => {
    const issues = checkFile(join(CONTENT_DIR, file), file);
    allIssues = allIssues.concat(issues);
  });

  const projectIssues = checkPublishedProjects();
  allIssues = allIssues.concat(projectIssues);

  if (allIssues.length > 0) {
    console.log("Content issues found:");
    allIssues.forEach((issue) => console.log(`  - ${issue}`));

    if (isRelease) {
      console.log("\ncheck:release FAILED");
      process.exit(1);
    } else {
      console.log("\ncheck:content WARNING");
      process.exit(0);
    }
  } else {
    console.log("All content checks passed.");
    process.exit(0);
  }
}

main();