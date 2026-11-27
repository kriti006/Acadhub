<a id="acadhub"></a>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/hero-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="assets/readme/hero-light.svg">
    <img src="assets/readme/hero-dark.svg" alt="AcadHub — Unified Academic Operating System connecting Student, Faculty, and Admin workflows through Spring Boot and MySQL" width="100%" draggable="false"/>
  </picture>
</p>

<h1 align="center">Your campus deserves <em>unified clarity.</em></h1>

<p align="center">
  <a href="#quickstart"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/btn-quickstart-dark.svg"><source media="(prefers-color-scheme: light)" srcset="assets/readme/btn-quickstart-light.svg"><img src="assets/readme/btn-quickstart-light.svg" alt="Quick Start" height="36" align="absmiddle"/></picture></a> &nbsp;·&nbsp;
  <a href="#gallery"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/btn-gallery-dark.svg"><source media="(prefers-color-scheme: light)" srcset="assets/readme/btn-gallery-light.svg"><img src="assets/readme/btn-gallery-light.svg" alt="Live Gallery" height="36" align="absmiddle"/></picture></a> &nbsp;·&nbsp;
  <a href="#architecture"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/btn-arch-dark.svg"><source media="(prefers-color-scheme: light)" srcset="assets/readme/btn-arch-light.svg"><img src="assets/readme/btn-arch-light.svg" alt="Architecture" height="36" align="absmiddle"/></picture></a> &nbsp;·&nbsp;
  <a href="#demo-logins"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/btn-demo-dark.svg"><source media="(prefers-color-scheme: light)" srcset="assets/readme/btn-demo-light.svg"><img src="assets/readme/btn-demo-light.svg" alt="Demo Logins" height="36" align="absmiddle"/></picture></a>
</p>

<p align="center">
  AcadHub connects attendance compliance, trigger-verified grading, course-scoped study materials, 50 MB assignment uploads, and institutional analytics inside a single Spring Boot + MySQL workspace — with an instant offline browser mode when you just want to explore.
</p>

<p align="center">
  <b>Trigger-Verified</b> · MySQL O..F grades &nbsp;·&nbsp; <b>Role-Scoped</b> · Student, Faculty, Admin &nbsp;·&nbsp; <b>Dual-Engine</b> · Server + Offline
</p>

<div align="center">

![Java](https://img.shields.io/badge/Java-17%20LTS-E59A63?style=flat-square)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.5.6-16A534?style=flat-square)
![MySQL](https://img.shields.io/badge/MySQL-8.0%2B-3572A5?style=flat-square)
![Port](https://img.shields.io/badge/Port-8086-0D9488?style=flat-square)
![Uploads](https://img.shields.io/badge/File%20Vault-50%20MB-5B5BD6?style=flat-square)

</div>

```text
    ___                 ____  __      __         __
   /   | _________ ____/ / / / /_  __/ /_       / /___ __   ______ _
  / /| |/ ___/ __ `/ __  / /_/ / / / / __ \ __  / / __ `/ | / / __ `/
 / ___ / /__/ /_/ / /_/ / __  / /_/ / /_/ // /_/ / /_/ /| |/ / /_/ /
/_/  |_\___/\__,_/\__,_/_/ /_/\__,_/_.___/ \____/\__,_/ |___/\__,_/

  [ Student :75% ] ◄────► [ Spring Boot :8086 ] ◄────► [ MySQL 8.0 Triggers ]
  [ Faculty :O..F]            │  HttpSession RBAC           │  at_risk_students
  [ Admin   :Audit]           ▼                             ▼
                       uploads/ (50MB Vault)         localStorage Fallback
```

<br/>

---

<a id="quickstart"></a>
<h2 align="center">Get started <em>in 60 seconds</em></h2>

<p align="center">
  Run the full-stack Spring Boot + MySQL server, or double-click <a href="index.html"><code>index.html</code></a> for zero-setup standalone mode.
</p>

```sh
# 1. Clone and enter the project
git clone https://github.com/kriti006/Acadhub_java.git
cd Acadhub_java

# 2. Initialize MySQL (Windows 1-click script — or import sql/*.sql manually)
.\setup-db.bat

# 3. Launch Spring Boot on http://localhost:8086
.\mvnw.cmd spring-boot:run
```

<details>
<summary><strong>Manual SQL import, Environment Variables &amp; CLI Mode</strong></summary>

#### 1. Import MySQL scripts manually (macOS / Linux / Git Bash)

```bash
for f in \
  sql/01_database.sql sql/02_tables.sql sql/03_alter_tables.sql \
  sql/04_insert_data.sql sql/06_views.sql sql/07_triggers.sql \
  sql/08_procedures.sql sql/09_functions.sql sql/10_cursor_procedures.sql \
  sql/14_study_material_submissions.sql sql/15_accountability_seed.sql \
  sql/16_file_upload_support.sql sql/17_advanced_academic_workflow.sql
do
  mysql -h 127.0.0.1 -P 3306 -u root -p < "$f"
done
```

#### 2. Database environment overrides ([`DBConnection.java`](src/main/java/db/DBConnection.java))

```powershell
# PowerShell
$env:DB_URL = "jdbc:mysql://localhost:3306/acadhub_java?allowPublicKeyRetrieval=true&useSSL=false&serverTimezone=UTC"
$env:DB_USER = "root"
$env:DB_PASSWORD = "your_mysql_password"
```

#### 3. Other run modes
- **Windows 1-click launcher:** [`run-web.bat`](run-web.bat) auto-detects JDK/Maven and creates `uploads/` *(note: its auto-open URL still targets `8085`, while [`application.properties`](src/main/resources/application.properties) serves on `8086`)*.
- **Zero-config browser mode:** Open [`index.html`](index.html) directly — [`app.js`](src/main/resources/static/app.js) switches to `localStorage` automatically when `/api/me` is offline.
- **Console CLI:** `.\mvnw.cmd compile exec:java -Dexec.mainClass="Main"`

</details>

<a id="demo-logins"></a>
<h3 align="center">Disposable Demo Credentials</h3>

> Seeded public demonstration accounts from [`sql/04_insert_data.sql`](sql/04_insert_data.sql) and [`app.js`](src/main/resources/static/app.js) for local testing only.

| Role | Username | Password | What you can test |
| :--- | :--- | :--- | :--- |
| **Student** (`Kriti`) | `kriti16` | `kri16` | Marks & `75%` attendance donuts, course materials, `50 MB` assignment upload |
| **Student** (`Lavdeep`) | `lavdeep23` | `lav23` | Enrolled in `UCS310` & `CS102` |
| **Faculty** (`Prof. Raj Sharma`) | `raj24` | `raj24` | Mark attendance, enter trigger-graded marks, publish files, grade submissions |
| **Admin** (`Admin1`) | `doaa30` | `adm@123` | Course-faculty matrix, at-risk guard, user creation, transcripts, audit logs |

<br/><br/>

---

<a id="philosophy"></a>
<h2 align="center">One closed loop — <em>for the whole campus</em></h2>

<p align="center">
  Instead of scattering attendance sheets, slide PDFs, assignment links, and grades across disconnected tools,<br/>
  AcadHub binds institutional governance, teaching execution, and student progress to one shared relational core.
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/identity-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="assets/readme/identity-light.svg">
    <img src="assets/readme/identity-dark.svg" alt="AcadHub closed-loop accountability model" width="100%"/>
  </picture>
</p>

<br/>

<a id="perspectives"></a>
<h2 align="center">Three role workspaces, <em>strictly scoped</em></h2>

<p align="center">
  Every endpoint checks <code>HttpSession</code> identity and course ownership before reading or writing a single row.
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/roles-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="assets/readme/roles-light.svg">
    <img src="assets/readme/roles-dark.svg" alt="Student, Faculty, and Admin role cards" width="100%"/>
  </picture>
</p>

<details>
<summary><strong>Full Role Capability Matrix (Verified against Controllers &amp; SQL)</strong></summary>

| Capability | Student | Faculty | Admin | Source |
| :--- | :---: | :---: | :---: | :--- |
| Session login & role routing | `Yes` | `Yes` | `Yes` | [`AuthController.java`](src/main/java/web/AuthController.java) |
| Marks & attendance analytics | `Own` | `—` | `—` | [`StudentController.java`](src/main/java/web/StudentController.java) · [`ReportDAO.java`](src/main/java/dao/ReportDAO.java) |
| Campus notices feed | `Read` | `Read` | `CRUD` | [`AdminController.java`](src/main/java/web/AdminController.java) |
| Study material downloads | `Enrolled` | `Owner` | `All` | [`FileController.java`](src/main/java/web/FileController.java) |
| Publish materials & assignments (`50 MB`) | `—` | `Assigned` | `—` | [`FacultyController.java`](src/main/java/web/FacultyController.java) |
| Submit solutions & inspect feedback | `Own` | `Assigned` | `—` | [`StudentController.java`](src/main/java/web/StudentController.java) · [`FacultyController.java`](src/main/java/web/FacultyController.java) |
| Attendance marking & marks entry | `—` | `Assigned` | `—` | [`FacultyController.java`](src/main/java/web/FacultyController.java) |
| Course-faculty mapping & workload | `—` | `—` | `Yes` | [`AdminController.java`](src/main/java/web/AdminController.java) |
| At-risk student guard (`< 75%` / `< 40`) | `—` | `API` | `UI + API` | [`06_views.sql`](sql/06_views.sql) · [`AdminController.java`](src/main/java/web/AdminController.java) |
| Transcripts, timetables & audit log | `—` | `—` | `Yes` | [`AdminController.java`](src/main/java/web/AdminController.java) |

</details>

<br/><br/>

---

<a id="gallery"></a>
<h2 align="center">See it <em>running live</em></h2>

<p align="center">
  Genuine captures from the running Spring Boot + MySQL 8.0 build — zero mockups.
</p>

| Landing Experience (`index.html`) | Split Workstation Login (`login.html`) |
| :---: | :---: |
| <img src="assets/readme/screenshots/landing-overview.png" alt="AcadHub Landing Page" width="100%"> | <img src="assets/readme/screenshots/login-portal.png" alt="AcadHub 2-Column Split Login Portal" width="100%"> |
| **Landing Overview** — Unified campus positioning & live academic preview. | **Role-Aware Auth** — Tabbed role selector, presets & workstation art. |

| Student Dashboard (`student.html`) | Faculty Publishing (`faculty.html`) |
| :---: | :---: |
| <img src="assets/readme/screenshots/student-dashboard.png" alt="AcadHub Student Dashboard" width="100%"> | <img src="assets/readme/screenshots/faculty-workspace.png" alt="AcadHub Faculty Material Publishing" width="100%"> |
| **Student Analytics** — `79%` marks donut, `67%` attendance ring & notices. | **50 MB Material Dropzone** — Drag-and-drop publishing scoped by course. |

| Admin Console · Dark (`admin.html`) | Admin Console · High-Contrast Light (`admin.html`) |
| :---: | :---: |
| <img src="assets/readme/screenshots/admin-dashboard.png" alt="AcadHub Admin Dashboard Dark Theme" width="100%"> | <img src="assets/readme/screenshots/admin-dashboard-light.png" alt="AcadHub Admin Dashboard High-Contrast Light Theme" width="100%"> |
| **Dark Console** — Live cohort stats, at-risk guard & enrollment graph. | **High-Contrast Light Mode** — `#EEF2F6` canvas with crisp `#CBD5E1` cards. |

<br/><br/>

---

<a id="architecture"></a>
<h2 align="center">Engineered for <em>relational integrity</em></h2>

<p align="center">
  Raw JDBC transactions, database triggers, SQL analytical views, and path-safe disk I/O — with zero ORM magic.
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/architecture-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="assets/readme/architecture-light.svg">
    <img src="assets/readme/architecture-dark.svg" alt="AcadHub Layered System Architecture" width="100%"/>
  </picture>
</p>

<br/>

<h3 align="center">50 MB Assignment &amp; File Vault Pipeline</h3>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/journey-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="assets/readme/journey-light.svg">
    <img src="assets/readme/journey-dark.svg" alt="Assignment upload, student submission, and grading flow" width="100%"/>
  </picture>
</p>

```mermaid
sequenceDiagram
    autonumber
    actor Faculty
    participant UI as faculty.html / app.js
    participant Ctrl as FacultyController
    participant Rows as Rows.java (JDBC)
    participant DB as MySQL 8.0 (acadhub_java)

    Faculty->>UI: Enter marks (rollNo, assessmentId, marks)
    UI->>Ctrl: POST /api/faculty/marks (HttpSession)
    Ctrl->>Ctrl: Verify Role == "Faculty" + teaches() + enrolled()
    Rows->>DB: INSERT / UPDATE STUDENT_PERFORMANCE
    Note over DB: trg_sp_before_insert/update validates 0..total_marks,<br/>assigns grade (O..F) & result (Pass/Fail)
    Note over DB: trg_sp_after_insert appends to performance_log
    DB-->>Ctrl: Commit OK (or SQLSTATE 45000 error)
    Ctrl-->>UI: 200 {"status": "saved"} / 400 {"error": "..."}
```

<br/>

<a id="engineering"></a>
<h3 align="center">Engineering Notes &amp; Honest Codebase Audit</h3>

<details>
<summary><strong>Architecture &amp; Stack Breakdown</strong></summary>

| Layer | Verified Technology | Role in Codebase |
| :--- | :--- | :--- |
| **Backend** | Java `17` · Spring Boot `3.5.6` | Embedded Tomcat (`8086`), 5 REST controllers, `HttpSession` RBAC ([`pom.xml`](pom.xml)) |
| **Frontend** | HTML5 · CSS3 · Vanilla JS | Portal pages + [`ui.js`](src/main/resources/static/ui.js) + dual-engine [`app.js`](src/main/resources/static/app.js) |
| **Database** | MySQL `8.0+` · `mysql-connector-j 8.4.0` | `17` tables, `6` views, `3` triggers, stored procedures & SQL functions ([`sql/`](sql/)) |
| **Data Access** | Raw JDBC ([`Rows.java`](src/main/java/db/Rows.java)) | Parameterized `PreparedStatement` helpers & manual `setAutoCommit(false)` transactions |
| **Storage** | [`FileStorageService.java`](src/main/java/web/FileStorageService.java) | Normalized path checks, UUID filename prefixing, `50 MB` limit, `%PDF-1.4` demo fallback |

</details>

<details>
<summary><strong>Key Design Decisions (and Known Gaps)</strong></summary>

1. **Database-enforced invariants:** [`07_triggers.sql`](sql/07_triggers.sql) blocks out-of-range marks via `SIGNAL SQLSTATE '45000'`, which controllers map directly to HTTP `400`. [`06_views.sql`](sql/06_views.sql) centralizes `< 75%` attendance / `< 40` marks risk in `at_risk_students`.
2. **Multi-port MySQL resilience:** [`DBConnection.java`](src/main/java/db/DBConnection.java) prioritizes `DB_URL` / `DB_USER` / `DB_PASSWORD`, caches the active URL, and checks both ports `3307` and `3306`.
3. **Static file mirroring:** [`application.properties`](src/main/resources/application.properties) configures `file:./,classpath:/static/,classpath:/public/`, keeping root and `src/main/resources/static/` aligned for both server and direct `file://` execution.
4. **Honest audit of unhardened areas:**
   - [`UserDAO.java`](src/main/java/dao/UserDAO.java) currently checks plaintext `username = ? AND password = ?` (no BCrypt hashing yet) and does not yet enforce `is_active = 1` on login.
   - Legacy CLI `FacultyDAO.saveMarks()` references a `MARKS` table rather than `STUDENT_PERFORMANCE`.
   - No `src/test/` JUnit test suite exists yet.

</details>

<details>
<summary><strong>Git Timeline, Roadmap &amp; Repository Tree</strong></summary>

#### 47-Commit Evolution (`Oct 19 – Nov 28, 2026`)
- **`Oct 19`** — Initial Java CLI, DAOs & SQL schema `01`–`13` (`b42db28`)
- **`Oct 27 – 30`** — Spring Boot `3.5.6` REST API, Ocean Teal portals & 360° matrix (`43632b4`, `5ce0143`)
- **`Nov 03 – 05`** — `50 MB` file vault (`f2396d1`), standalone browser mode (`0d0ce58`) & Athena sidebar (`ed005e8`)
- **`Nov 05 – 06`** — Dual donut charts (`3da6788`), workstation login (`0f2830f`), announcements (`bf6ed33`) & grading (`5457b4c`)
- **`Nov 20 – 28`** — UI declutter (`4d12009`), full light mode (`4da2c48`), Admin/Faculty fixes (`3fdd4a1`) & port `8086` (`e36c324`)

#### Roadmap
- `Shipped`: Multi-role portals, `50 MB` file vault, MySQL triggers/views, transcripts, `audit_log`, dual-theme UI, offline browser mode
- `Planned`: BCrypt hashing + `is_active` login check, `MockMvc` test suite (`src/test/`), CLI `FacultyDAO` alignment

#### Tree
```text
Acadhub_java/
├── pom.xml / mvnw / mvnw.cmd               # Java 17 + Spring Boot 3.5.6 build
├── setup-db.bat / run-web.bat / run-cli.bat# Windows setup & launchers
├── index.html, login.html, ...             # Root-mirrored portals (file:// mode)
├── assets/readme/                          # Animated SVGs & live PNG screenshots
├── sql/                                    # 17 MySQL schema, view, trigger & seed files
├── uploads/                                # Local 50MB materials/ & submissions/ vault
└── src/main/
    ├── java/{App,Main,db,model,dao,ui,web} # Spring Boot + JDBC + CLI layers
    └── resources/                          # application.properties + static/ web assets
```

</details>

<br/>

---

<a id="contributors"></a>
<h2 align="center">Contributors &amp; <em>Colophon</em></h2>

<div align="center">

| Contributor | Commits | Repository |
| :--- | :---: | :--- |
| **Guntaas Singh** | `37` | [`kriti006/Acadhub_java`](https://github.com/kriti006/Acadhub_java) |
| **Kriti** | `9` | [`kriti006/Acadhub_java`](https://github.com/kriti006/Acadhub_java) |
| **LavdeepSingh23** | `1` | [`kriti006/Acadhub_java`](https://github.com/kriti006/Acadhub_java) |

</div>

<details>
<summary>Field Notes · Colophon</summary>

- **Visual System:** Transparent CSS-animated SVGs in [`assets/readme/`](assets/readme/) using adaptive light/dark `<picture>` sources.
- **Easter Egg:** Check [`FileStorageService.java`](src/main/java/web/FileStorageService.java#L105) — it synthesizes an inline `%PDF-1.4` fallback document on the fly so seeded course links never 404 on a fresh clone.

</details>

<br/>

<p align="center">
  <sub><strong>AcadHub</strong> · Java 17 · Spring Boot 3.5.6 · MySQL 8.0 · <a href="#acadhub">Back to top ↑</a></sub>
</p>
