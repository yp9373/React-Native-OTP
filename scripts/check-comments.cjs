const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

const ignored = new Set([
  'node_modules',
  'dist',
  'coverage',
  '.git',
  'Pods',
  'build',
  '.bundle',
  'vendor',
  '.gradle',
  '.kotlin',
  '.cxx',
  'DerivedData',
  'xcuserdata',
]);
const sourceFile = /\.(?:[cm]?[jt]sx?|json|css)$/;
const nativeFile = /\.(?:gradle|kt|swift|pbxproj)$/;
const markupFile = /\.(?:xml|plist|storyboard|xcprivacy|xcscheme)$/;
const hashConfigFile =
  /(?:^Gemfile$|^Podfile(?:\.lock)?$|^gradlew$|^\.gitignore$|^\.xcode\.env$|\.(?:properties|pro)$)/;
let found = false;

function report(file, line) {
  process.stderr.write(`${file}:${line} contains a comment\n`);
  found = true;
}

function scanNative(file, name) {
  const pattern = nativeFile.test(name)
    ? /(?:^\s*\/\/|\/\*)/m
    : markupFile.test(name)
      ? /<!--/
      : hashConfigFile.test(name)
        ? /(?:^|[ \t])#(?![!{])/m
        : name === 'gradlew.bat'
          ? /^\s*(?:@?rem\b|::)/im
          : null;
  if (!pattern) return;
  const text = fs.readFileSync(file, 'utf8');
  const comment = pattern.exec(text);
  if (comment) report(file, text.slice(0, comment.index).split('\n').length);
}

function scan(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (ignored.has(entry.name)) continue;
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      scan(file);
    } else if (sourceFile.test(entry.name)) {
      const text = fs.readFileSync(file, 'utf8');
      const scanner = ts.createScanner(
        ts.ScriptTarget.Latest,
        false,
        ts.LanguageVariant.Standard,
        text,
      );
      for (
        let token = scanner.scan();
        token !== ts.SyntaxKind.EndOfFileToken;
        token = scanner.scan()
      ) {
        if (
          token === ts.SyntaxKind.SingleLineCommentTrivia ||
          token === ts.SyntaxKind.MultiLineCommentTrivia
        ) {
          const line = text.slice(0, scanner.getTokenPos()).split('\n').length;
          report(file, line);
        }
      }
    } else {
      scanNative(file, entry.name);
    }
  }
}

scan('.');
if (found) process.exitCode = 1;
else
  process.stdout.write('No comments found in project source, tests, styles, or configuration.\n');
