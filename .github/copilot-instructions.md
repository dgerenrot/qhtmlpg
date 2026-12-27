# Copilot instructions for qhtmlpg

## Project summary

qhtmlpg is a CommonJS Node.js CLI that turns a compact tag-pattern string into a complete HTML document. The executable is `src/index.js`, and the package entry point/bin is the same file.

## Build, test, and lint

- Install: `npm install`
- Run the CLI: `node src/index.js "<tag pattern>"`
- Print full CLI usage: `node src/index.js -u`
- Write output to a file: `node src/index.js -o output.html "<tag pattern>"`
- Full test suite: `npm test`
- Single test case: `./runtests.sh <line-number>` in Git Bash
  - The 37 lines in `test.sh` are individual smoke-test commands.
  - Example: `./runtests.sh 27`
- Run `test.sh` directly for development: `bash ./runtests.sh`

The test runner is a shell smoke-test list, not a unit-test framework: `test.sh` contains CLI invocations and `runtests.sh` executes all of them or one numbered line. It does not provide output assertions. On Windows, run the scripts from Git Bash; `npm test` may not execute `./runtests.sh` correctly under plain PowerShell/cmd.

There is no build step, bundler, ESLint configuration, formatter configuration, or lint script. The package requires Node.js `^22.22.2 || ^24.15.0 || >=26.0.0`.

## Architecture

The CLI pipeline is:

1. `src/index.js` loads options and usage text, creates the printer and parser, and performs the top-level error/exit behavior.
2. `src/utils/load_opts.js` uses `nopt` to parse options and exports normalized values such as `tabSize`, `outFile`, `docType`, `addStyle`, and `addMeta`.
3. `src/qhtmlparser.js` tokenizes and parses the tag-pattern argument, then calls methods on the configured printer/tag processor.
4. `src/qhtmlprinter.js` maintains the open-tag stack, indentation, classes, IDs, attributes, and output stream. It prints the document head, generated body, and closing tags.
5. `src/qhtmltagprocessor.js` is the tag-name and form/table attribute constants exposed to parser/printer code.
6. `src/utils/constants.js` defines shared spacing, quote, doctype, and table-size constants.
7. `src/utils/err.js` owns the parser and duplicate-ID error exits.

The parser and printer communicate through a small processor interface: `openTag`, `finishCurrOpenTag`, `closeCurrTag`, `addClass`, `addId`, `addAttr`, and `processTableDims`. Keep this interface consistent if changing parser/printer behavior.

## Tag-pattern conventions

- `[]` defaults to a `div`.
- Nesting is represented with square brackets, for example `p[] s[[] []]`.
- Tag descriptors may contain one tag specifier, multiple classes, one ID, and an attribute list:
  `S.myclass1.foo.#myId.myclass2(att="bar", att2="baz")[[]]`
- Supported tag specifiers include `d`, `p`, `h`, `f`, `s`, `S`, `m`, `F`, `1`-`6`, and `t`.
- `F[...]` automatically adds `method="post"` and `action=""`.
- Tables use `tNxM`, for example `t2x3[]`; generated `<tr>`/`<td>` content filling is not supported.
- Attribute values are quote-delimited and comma-separated in parentheses.
- The parser intentionally does not enforce HTML-version compatibility for tags such as `header`, `footer`, and `section`.

## Code conventions

- Source is plain CommonJS/JavaScript ES5-style code: constructor-style modules export functions that return `this`, and call sites use `new require(...)(...)`.
- Module-level variables hold parser and printer state. Changes to parser/printer state should preserve the existing single-document, single-run lifecycle.
- Constants are initialized by calling modules such as `require('./utils/constants')()`; this project also relies on a few module-created globals, especially doctype mappings and shared token constants.
- Parser methods manipulate a position index into the input string and emit parse failures through `src/utils/err.js`.
- Printer output goes to `console.log` unless `setOutFile` is given a writable stream.
- Indentation is based on a configurable number of spaces per nesting level; the default is 4.
- Usage text lives in `src/resources/`; changes to CLI options or command syntax should update `usage.txt` and `short_usage.txt` as applicable.
- `-s` and `-m` are boolean-string options; `yes`/`true` enable them, and omitted values are treated as enabled.
