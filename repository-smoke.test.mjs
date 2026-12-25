import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { execFileSync } from 'node:child_process'

test('parse the application entry point', () => {
  const entry = 'edu/ufl/cise/plcsp23/Scanner.java'
  const source = readFileSync(entry, 'utf8')
  assert.ok(source.trim(), entry + ' is empty')
  const tmp = mkdtempSync(join(tmpdir(), 'parse-'))
  try {
    const parser = join(tmp, 'Parse.java')
    writeFileSync(parser, `import javax.tools.*;
import com.sun.source.util.JavacTask;
class Parse {
  public static void main(String[] args) throws Exception {
    var compiler = ToolProvider.getSystemJavaCompiler();
    var issues = new DiagnosticCollector<JavaFileObject>();
    try (var manager = compiler.getStandardFileManager(issues, null, null)) {
      var task = (JavacTask) compiler.getTask(null, manager, issues, null, null, manager.getJavaFileObjects(args));
      task.parse();
      if (!issues.getDiagnostics().isEmpty()) throw new AssertionError(issues.getDiagnostics());
    }
  }
}`)
    execFileSync('java', [parser, entry])
  } finally { rmSync(tmp, {recursive:true, force:true}) }
})
