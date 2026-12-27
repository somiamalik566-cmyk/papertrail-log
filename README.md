# PaperTrail Research Log

A local-first reading log for students who want to organize their own notes and read research papers critically. The form encourages separation of research questions, methods, findings, and limitations instead of copying an abstract.

## Run
Open `index.html` in a browser with `papertrail.js` in the same directory. No server, dependencies, account, or data collection. Automated tests: `node test.js` using Node.js.

## Features
- Create, edit, remove and search reading records.
- Filter reading progress; record author, year, source URL and tags.
- Record research question, method, findings, limitations and personal notes separately.
- Export CSV for analysis or JSON for backups, and append imported JSON.
- Local browser storage; no articles or research notes are submitted externally.

## Learn the code
1. Read `cleanRecord` to see validation and safe URL handling. Try entering a non-HTTP source; explain why it is rejected.
2. Read `search` to follow how query and status filters combine.
3. Add a fictional record, export JSON, and inspect the fields. Import it to understand serialization.
4. Review `csv` to understand quote escaping and protection against spreadsheets interpreting text as a formula.
5. Add a new "next question" field consistently in validation, form, search, display and export; write tests.

## Responsible research
The app provides no automated citations or claims. Record the original source accurately, paraphrase in your own words, and distinguish your interpretation from reported findings. No real papers or private notes are bundled. Use nonconfidential notes on your own device, and export backups before clearing the browser. Source links are user-supplied and are not automatically verified.

Initial educational release prepared with AI assistance for genuine future student-led review. No established adoption yet. Contributions should include reproducible examples and automated checks. Possible improvements include tags as a filter, duplicate detection, and progress visualization.
