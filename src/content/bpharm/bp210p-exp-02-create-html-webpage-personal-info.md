---
title: "Create an HTML Web Page to Show Personal Information"
description: "Complete BP210P PCI practical manual to build a clean, structured personal profile webpage using semantic HTML5 tags, tables, lists, and inline CSS."
semester: 2
type: "Practical"
practicalType: "Web Development"
subjectCode: "BP210P"
subjectName: "Computer Applications in Pharmacy"
subject: "Computer Applications in Pharmacy"
author: "BreakingConcept Editorial Team"
cover: "/uploads/bp210p-exp-02-create-html-webpage-personal-info-cover.png"
pubDate: 2027-01-02
---

> **Quick Takeaway:** Every webpage begins with the **HTML5 skeleton** (`<!DOCTYPE html>`, `<html>`, `<head>`, `<body>`). Combine semantic headings (`<h1>`–`<h3>`), profile **lists** (`<ul>`), academic **tables** (`<table>`), links (`<a>`), and clean inline **CSS** inside a `.html` file opened directly in any web browser.

## 1. Aim
To create a clean, well-structured **HTML web page displaying personal, educational, and contact information** using standard HTML tags and basic CSS styling as per PCI B.Pharm `BP210P` syllabus.

## 2. Objectives
- Understand the basic anatomy of an **HTML5 document** (`<head>`, `<title>`, `<body>`).
- Use core tags correctly: headings (`<h1>`–`<h3>`), paragraphs (`<p>`), lists (`<ul>`/`<ol>`), tables (`<table>`, `<tr>`, `<th>`, `<td>`), images (`<img>`), and hyperlinks (`<a>`).
- Save source code with a **`.html` extension** and render/debug it in a web browser.

## 3. Apparatus & Materials
- **Hardware:** Desktop/Laptop computer.
- **Software:** Text/Code editor (**Notepad**, Notepad++, or VS Code) and a modern web browser (**Chrome / Edge / Firefox**).

## 4. Theory / Principle & Chemical Reactions
**HTML (HyperText Markup Language)** is the standard markup language used to structure content on the World Wide Web.
- **Tags &amp; Elements:** Most HTML tags come in opening/closing pairs (`<tag>content</tag>`), while *void/empty* elements (`<br>`, `<hr>`, `<img>`, `<meta>`) require no closing tag.
- **Document Hierarchy:**
  - `<!DOCTYPE html>` — Declares HTML5 mode to the browser.
  - `<html>` — Root container element.
  - `<head>` — Non-visible metadata (`<title>`, `<meta charset="UTF-8">`, `<style>`).
  - `<body>` — All visible text, images, tables, and links rendered on screen.

## 5. Labeled Diagram
<div class="bc-diagram-card"><svg viewBox="0 0 820 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="HTML5 Document Structure and Rendered Personal Profile">
<rect x="0" y="0" width="820" height="460" rx="16" fill="#f7fbf9" stroke="#cbd5e1" stroke-width="1.5"/>
<text x="410" y="34" text-anchor="middle" font-family="system-ui,sans-serif" font-size="16" font-weight="700" fill="#0f172a">BP210P Exp-02: HTML5 Source Structure &rarr; Browser Output</text>
<rect x="30" y="60" width="365" height="365" rx="12" fill="#0f172a" stroke="#334155" stroke-width="1.5"/>
<text x="50" y="88" font-family="monospace" font-size="12" fill="#38bdf8">&lt;!DOCTYPE html&gt;</text>
<text x="50" y="110" font-family="monospace" font-size="12" fill="#7dd3fc">&lt;html lang="en"&gt;</text>
<text x="66" y="136" font-family="monospace" font-size="12" fill="#a78bfa">&lt;head&gt;</text>
<text x="82" y="158" font-family="monospace" font-size="11.5" fill="#e2e8f0">&lt;title&gt;Personal Profile&lt;/title&gt;</text>
<text x="82" y="180" font-family="monospace" font-size="11.5" fill="#e2e8f0">&lt;style&gt; /* CSS rules */ &lt;/style&gt;</text>
<text x="66" y="202" font-family="monospace" font-size="12" fill="#a78bfa">&lt;/head&gt;</text>
<text x="66" y="232" font-family="monospace" font-size="12" fill="#34d399">&lt;body&gt;</text>
<text x="82" y="256" font-family="monospace" font-size="11.5" fill="#fde68a">&lt;h1&gt;Student Name&lt;/h1&gt;</text>
<text x="82" y="278" font-family="monospace" font-size="11.5" fill="#e2e8f0">&lt;p&gt;B.Pharm II Semester&lt;/p&gt;</text>
<text x="82" y="300" font-family="monospace" font-size="11.5" fill="#f9a8d4">&lt;table&gt;...Education...&lt;/table&gt;</text>
<text x="82" y="322" font-family="monospace" font-size="11.5" fill="#93c5fd">&lt;ul&gt;&lt;li&gt;Skills&lt;/li&gt;&lt;/ul&gt;</text>
<text x="82" y="344" font-family="monospace" font-size="11.5" fill="#e2e8f0">&lt;a href="mailto:..."&gt;Email&lt;/a&gt;</text>
<text x="66" y="368" font-family="monospace" font-size="12" fill="#34d399">&lt;/body&gt;</text>
<text x="50" y="394" font-family="monospace" font-size="12" fill="#7dd3fc">&lt;/html&gt;</text>
<line x1="398" y1="242" x2="424" y2="242" stroke="#0f766e" stroke-width="3" marker-end="url(#arr)"/>
<rect x="430" y="60" width="360" height="365" rx="12" fill="#ffffff" stroke="#0284c7" stroke-width="1.8"/>
<rect x="430" y="60" width="360" height="34" rx="10" fill="#e2e8f0"/>
<circle cx="452" cy="77" r="5" fill="#ef4444"/>
<circle cx="470" cy="77" r="5" fill="#eab308"/>
<circle cx="488" cy="77" r="5" fill="#22c55e"/>
<text x="610" y="81" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#475569">profile.html — Browser Preview</text>
<rect x="454" y="114" width="312" height="58" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.2"/>
<circle cx="488" cy="143" r="19" fill="#0f766e"/>
<text x="488" y="148" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="700" fill="#ffffff">BC</text>
<text x="520" y="139" font-family="system-ui,sans-serif" font-size="14" font-weight="700" fill="#0f172a">B.Pharm Student Profile</text>
<text x="520" y="158" font-family="system-ui,sans-serif" font-size="11" fill="#047857">Semester II | Pharmacy Student</text>
<text x="454" y="198" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="#0369a1">Education Details (&lt;table&gt;)</text>
<rect x="454" y="208" width="312" height="68" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
<line x1="454" y1="232" x2="766" y2="232" stroke="#cbd5e1" stroke-width="1"/>
<line x1="454" y1="254" x2="766" y2="254" stroke="#cbd5e1" stroke-width="1"/>
<text x="466" y="224" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#334155">Qualification | Board | Year | %</text>
<text x="466" y="247" font-family="system-ui,sans-serif" font-size="10" fill="#475569">12th (PCB) | CBSE | 2026 | 88%</text>
<text x="466" y="269" font-family="system-ui,sans-serif" font-size="10" fill="#475569">B.Pharm Sem I | PCI | 2026 | 8.4 SGPA</text>
<text x="454" y="302" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="#0369a1">Skills &amp; Interests (&lt;ul&gt;)</text>
<text x="466" y="324" font-family="system-ui,sans-serif" font-size="11" fill="#334155">&bull; Pharmaceutical Analysis &amp; Lab Work</text>
<text x="466" y="344" font-family="system-ui,sans-serif" font-size="11" fill="#334155">&bull; MS Access &amp; Drug Information Systems</text>
<rect x="454" y="366" width="312" height="36" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1"/>
<text x="610" y="388" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#1d4ed8">Contact: student@college.edu</text>
<defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/></marker></defs>
</svg></div>

## 6. Step-by-Step Procedure
1. **Open Text Editor:** Launch Notepad (Windows) or VS Code and create a new file.
2. **Type the HTML5 Code:** Copy and customise the template below with your real details:
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Personal Information — B.Pharm Profile</title>
  <style>
    body { font-family: Arial, sans-serif; max-width: 720px; margin: 32px auto; color: #1e293b; }
    h1 { color: #0f766e; border-bottom: 2px solid #0f766e; padding-bottom: 6px; }
    table { width: 100%; border-collapse: collapse; margin: 12px 0; }
    th, td { border: 1px solid #cbd5e1; padding: 8px; text-align: left; }
    th { background: #ecfdf5; }
  </style>
</head>
<body>
  <h1>Your Full Name</h1>
  <p><strong>Course:</strong> B.Pharm (Semester II) | <strong>Roll No.:</strong> BP2026-001</p>
  <h2>Academic Qualifications</h2>
  <table>
    <tr><th>Qualification</th><th>Board / University</th><th>Year</th><th>Score</th></tr>
    <tr><td>12th (PCB)</td><td>CBSE</td><td>2026</td><td>88%</td></tr>
    <tr><td>B.Pharm Sem I</td><td>PCI Affiliated</td><td>2026</td><td>8.4 SGPA</td></tr>
  </table>
  <h2>Skills &amp; Hobbies</h2>
  <ul>
    <li>Pharmaceutical Laboratory Analysis</li>
    <li>Drug Information &amp; Database Management</li>
  </ul>
  <p><strong>Email:</strong> <a href="mailto:student@example.com">student@example.com</a></p>
</body>
</html>
```
3. **Save Properly:** Click **File → Save As**, set *Save as type* to **All Files**, and name the file **`profile.html`** (never `profile.html.txt`).
4. **Open in Browser:** Double-click `profile.html` to launch it in Chrome/Edge/Firefox and inspect layout, table borders, and clickable email link.

## 7. Observations & Evaluation
| HTML Tag Used | Purpose | Rendered Output |
|---|---|---|
| `<h1>`, `<h2>` | Main &amp; section headings | Bold, hierarchical titles |
| `<p>`, `<strong>` | Body text &amp; emphasis | Structured readable paragraphs |
| `<table>`, `<th>`, `<td>` | Academic qualification grid | Crisp bordered rows &amp; columns |
| `<ul>`, `<li>` | Unordered bullet list | Clean bulleted skills/hobbies |
| `<a href="mailto:...">` | Hyperlink | Clickable email action |

## 8. Key Rule / Reference / Calculation
- **File Extension Rule:** In Windows Notepad, always choose **All Files** when saving; otherwise Notepad silently saves `profile.html.txt` and displays raw code in the browser instead of a rendered page.
- **Always Close Paired Tags:** Unclosed `<table>` or `<b>` tags cascade formatting errors across the entire page below them.

## 9. Result / Report
A responsive, clean **HTML5 personal information webpage (`profile.html`)** incorporating headings, academic tables, bullet lists, inline CSS styling, and clickable contact links was successfully created and verified in a web browser.

## 10. Precautions & Sources of Error
- **Missing `alt` attribute on `<img>`:** Always include `alt="Description"` for accessibility and broken-image fallback.
- **Case-sensitive paths on servers:** When deploying online (e.g., Linux servers), `Photo.JPG` and `photo.jpg` are different files — keep filenames lowercase.

## 11. Clinical & Pharmaceutical Relevance
Modern **digital health portals, pharmacy e-learning hubs, electronic product labels (ePILs), and PubMed/DrugBank drug monograph pages** are all delivered to clinicians and patients using semantic HTML5, CSS, and web APIs.

## 12. High-Yield Viva Questions & Answers
<details><summary><strong>1. What does HTML stand for?</strong></summary><p>HyperText Markup Language — the standard markup language for structuring web pages.</p></details>
<details><summary><strong>2. What is the difference between &lt;head&gt; and &lt;body&gt;?</strong></summary><p><code>&lt;head&gt;</code> stores metadata, page title, and CSS styles (not displayed inside the page canvas); <code>&lt;body&gt;</code> contains all visible text, tables, lists, and images.</p></details>
<details><summary><strong>3. Name two empty (void) HTML tags that do not require a closing tag.</strong></summary><p><code>&lt;br&gt;</code> (line break), <code>&lt;hr&gt;</code> (horizontal rule), and <code>&lt;img&gt;</code> (image).</p></details>
<details><summary><strong>4. Which tags are used to create a table header cell vs. data cell?</strong></summary><p><code>&lt;th&gt;</code> defines a bold, centred table header cell; <code>&lt;td&gt;</code> defines a standard data cell.</p></details>
<details><summary><strong>5. Distinguish between &lt;ul&gt; and &lt;ol&gt;.</strong></summary><p><code>&lt;ul&gt;</code> creates an unordered bulleted list; <code>&lt;ol&gt;</code> creates an ordered numbered/alphabetical list.</p></details>
<details><summary><strong>6. What happens if you save an HTML file as profile.html.txt?</strong></summary><p>The browser opens it as plain text showing raw tags instead of rendering the webpage.</p></details>
<details><summary><strong>7. Which attribute creates a hyperlink destination in an anchor &lt;a&gt; tag?</strong></summary><p>The <code>href</code> attribute (e.g., <code>href="https://example.com"</code> or <code>href="mailto:..."</code>).</p></details>
<details><summary><strong>8. Why is CSS used alongside HTML?</strong></summary><p>HTML provides semantic structure and content, while CSS (Cascading Style Sheets) controls colours, typography, spacing, and responsive layout.</p></details>
