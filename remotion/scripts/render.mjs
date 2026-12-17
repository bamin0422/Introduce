// 영상과 poster를 ../public/videos에 렌더한다. 사용: pnpm render [id ...]
import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = resolve(root, "../public/videos");
mkdirSync(outDir, { recursive: true });

/** id: [poster로 쓸 프레임]. 모든 요소가 켜진 뒤의 장면을 고른다 */
const POSTER_FRAME = { "kmo-office": 200, "kmo-request": 250, "kmo-sentry": 330, "kmo-cve": 330, "kmo-review": 260 };
const ids = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(POSTER_FRAME);
const bin = resolve(root, "node_modules/.bin/remotion");

for (const id of ids) {
  execFileSync(bin, ["render", "src/index.ts", id, resolve(outDir, `${id}.mp4`), "--codec=h264", "--crf=26", "--pixel-format=yuv420p", "--muted"], { cwd: root, stdio: "inherit" });
  execFileSync(bin, ["still", "src/index.ts", id, resolve(outDir, `${id}-poster.jpg`), `--frame=${POSTER_FRAME[id]}`, "--image-format=jpeg", "--jpeg-quality=82"], { cwd: root, stdio: "inherit" });
}
