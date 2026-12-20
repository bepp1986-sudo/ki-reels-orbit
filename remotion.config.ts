import { Config } from "@remotion/cli/config";
import { existsSync } from "node:fs";

// Cloud machines can have Chromium preinstalled but block the browser download.
if (process.platform === "linux" && existsSync("/usr/bin/chromium")) {
  Config.setBrowserExecutable(existsSync("/dev/dri") ? "/usr/bin/chromium" : process.cwd() + "/scripts/chromium-cpu.sh");
}
