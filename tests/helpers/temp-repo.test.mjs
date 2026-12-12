import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { withTempRepo } from "./temp-repo.mjs";

test("withTempRepo creates a real git repository and cleans it up", async () => {
  let seen;
  await withTempRepo(async (repo) => {
    seen = repo.dir;
    assert.ok(existsSync(`${repo.dir}/.git`), "expected an initialised git repository");
    repo.write("docs/note.md", "hello");
    assert.equal(readFileSync(`${repo.dir}/docs/note.md`, "utf8"), "hello");
    repo.git("add", "-A");
    repo.git("commit", "-m", "test fixture");
    assert.match(repo.git("ls-files"), /docs\/note\.md/);
  });
  assert.equal(existsSync(seen), false, "expected the temp repository to be removed");
});

test("withTempRepo removes the directory and rethrows when the callback throws", async () => {
  let seen;
  await assert.rejects(
    withTempRepo(async (repo) => {
      seen = repo.dir;
      throw new Error("boom");
    }),
    /boom/,
    "expected the callback's rejection to propagate",
  );
  assert.equal(existsSync(seen), false, "expected the temp repository to be removed even on failure");
});

test("withTempRepo commits the bytes a test wrote, whatever the host's core.autocrlf", async () => {
  const configDir = mkdtempSync(join(tmpdir(), "ontology-kit-gitconfig-"));
  const globalConfig = join(configDir, "gitconfig");
  writeFileSync(globalConfig, "[core]\n\tautocrlf = input\n");
  const previous = process.env.GIT_CONFIG_GLOBAL;
  process.env.GIT_CONFIG_GLOBAL = globalConfig;
  try {
    await withTempRepo(async (repo) => {
      repo.write("crlf.txt", "one\r\ntwo\r\n");
      repo.git("add", "crlf.txt");
      repo.git("commit", "-qm", "crlf fixture");
      assert.equal(repo.git("show", "HEAD:crlf.txt"), "one\r\ntwo\r\n");
    });
  } finally {
    if (previous === undefined) delete process.env.GIT_CONFIG_GLOBAL;
    else process.env.GIT_CONFIG_GLOBAL = previous;
    rmSync(configDir, { recursive: true, force: true });
  }
});
