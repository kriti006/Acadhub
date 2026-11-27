<a id="acadhub"></a>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/hero-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/readme/hero-light.svg">
  <img alt="AcadHub — The Campus, Reimagined" src="assets/readme/hero-dark.svg" width="100%">
</picture>

<br>

**A unified academic operating system connecting institutional oversight, classroom execution, and student progress.**

AcadHub consolidates daily attendance compliance, trigger-verified assessment grading, course-scoped study materials, 50 MB assignment file exchange, and printable academic transcripts into a single Spring Boot and MySQL platform—paired with a zero-setup browser fallback for instant evaluation.

<p align="center">
  <a href="#philosophy">Philosophy</a> ·
  <a href="#perspectives">Perspectives</a> ·
  <a href="#features">Capabilities</a> ·
  <a href="#gallery">Interface Gallery</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#engineering">Engineering</a> ·
  <a href="#story">Story</a> ·
  <a href="#quickstart">Quick Start</a>
</p>

---

### Product Specification

| Attribute | Verified Implementation |
| :--- | :--- |
| **Category** | Academic Accountability & Course Operations Platform |
| **User Roles** | `Student` · `Faculty` · `Admin` (server-enforced `HttpSession` RBAC) |
| **Core Language** | Java 17 (`pom.xml`) · Vanilla JavaScript (`ES6+`) · SQL |
| **Backend Stack** | Spring Boot `3.5.6` (`spring-boot-starter-web`), Embedded Tomcat on port `8086` |
| **Database Engine** | MySQL `8.0+` (`acadhub_java`) via JDBC `PreparedStatement` & `mysql-connector-j 8.4.0` |
| **Runtime Modes** | Live Web Server (`:8086`) · Standalone Browser (`localStorage`) · Console CLI (`Main.java`) |
| **Storage Limit** | `50 MB` multipart file uploads (`uploads/materials/`, `uploads/submissions/`) |
| **Repository Status** | Active multi-contributor build (`47` commits, `17` SQL modules, `6` SQL views, `3` triggers) |

---

<a id="philosophy"></a>
## 01 · Product Philosophy

### The friction of fragmented campus workflows

In most academic departments, daily operations are split across disconnected surfaces: attendance lives in spreadsheets, lecture slides live in messaging threads, assignment submissions arrive via email or external drive links, and at-risk students are only noticed after mid-term results lock.

When those workflows do not share a single relational model, accountability breaks down:
- Students lack a real-time view of whether they meet the **75% attendance eligibility threshold** alongside assessment scores.
- Faculty spend manual effort reconciling enrolled rosters against uploaded files and grading scales.
- Administrators cannot trace who teaches what, which cohorts are falling behind, or what records changed.

### How AcadHub closes the loop

AcadHub treats the campus as one connected state machine. Every user action updates a shared relational core so institutional setup, classroom instruction, and student progress reinforce each other automatically.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/identity-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/readme/identity-light.svg">
  <img alt="AcadHub Closed-Loop Academic Accountability" src="assets/readme/identity-dark.svg" width="100%">
</picture>

---

<a id="perspectives"></a>
## 02 · The Three Perspectives

AcadHub delivers three distinct role workspaces served from dedicated portals and guarded by role-specific REST controllers.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/roles-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/readme/roles-light.svg">
  <img alt="AcadHub Role Workspaces: Student, Faculty, Admin" src="assets/readme/roles-dark.svg" width="100%">
</picture>

### Role Responsibilities & Workflows

- **Student Workspace ([`student.html`](src/main/resources/static/student.html) · [`StudentController.java`](src/main/java/web/StudentController.java))**
  - Monitors live assessment averages and course-level attendance against the 75% threshold via dual donut and progress charts.
  - Browses and downloads study materials strictly scoped to their `ENROLLMENT` records.
  - Submits coursework via drag-and-drop PC file uploads (up to `50 MB`) or external links, and inspects marks and instructor feedback.
  - Reads active campus broadcasts surfaced from the `announcements` table.

- **Faculty Workspace ([`faculty.html`](src/main/resources/static/faculty.html) · [`FacultyController.java`](src/main/java/web/FacultyController.java))**
  - Operates strictly within courses assigned in `FACULTY_COURSE` (verified server-side via `teaches()`).
  - Records and updates daily `Present` / `Absent` attendance per course date with audit trail entries.
  - Enters assessment marks into `STUDENT_PERFORMANCE`, letting MySQL triggers validate bounds and assign letter grades (`O` through `F`) and `Pass` / `Fail` status.
  - Publishes course materials and assignments (`Notes`, `Slides`, `Tutorials`, `Reference`, `Assignment`, `Quiz`), and reviews, downloads, and grades student submissions.

- **Admin Workspace ([`admin.html`](src/main/resources/static/admin.html) · [`AdminController.java`](src/main/java/web/AdminController.java))**
  - Oversees institution-wide counters, a live course enrollment bar chart, a 360-degree Course-Faculty-Student mapping matrix, and faculty mentoring workload.
  - Monitors `at_risk_students` (attendance `< 75%` or average marks `< 40`).
  - Provisions Student, Faculty, and Admin accounts transactionally (with one-click credential generation in the UI), edits profiles, changes roles, and toggles account flags.
  - Generates printable official academic transcripts, schedules timetable slots, publishes university-wide announcements, and reviews the latest `100` `audit_log` events.

### Capability Matrix

| Capability | Student | Faculty | Admin | Verification Source |
| :--- | :---: | :---: | :---: | :--- |
| Session login & role redirect | `Yes` | `Yes` | `Yes` | [`AuthController.java`](src/main/java/web/AuthController.java) |
| Personal marks & attendance analytics | `Yes` | `—` | `—` | [`StudentController.java`](src/main/java/web/StudentController.java) · [`ReportDAO.java`](src/main/java/dao/ReportDAO.java) |
| Campus announcements feed | `Read` | `Read` | `CRUD` | [`AdminController.java`](src/main/java/web/AdminController.java) · [`StudentController.java`](src/main/java/web/StudentController.java) |
| Study material download | `Enrolled` | `Owner` | `All` | [`FileController.java`](src/main/java/web/FileController.java) |
| Material & assignment publishing (`50 MB`) | `—` | `Assigned` | `—` | [`FacultyController.java`](src/main/java/web/FacultyController.java) |
| Work submission upload & feedback view | `Own` | `Assigned` | `—` | [`StudentController.java`](src/main/java/web/StudentController.java) · [`FacultyController.java`](src/main/java/web/FacultyController.java) |
| Attendance marking & marks entry | `—` | `Assigned` | `—` | [`FacultyController.java`](src/main/java/web/FacultyController.java) |
| Course & faculty accountability matrix | `—` | `—` | `Yes` | [`AdminController.java`](src/main/java/web/AdminController.java) |
| At-risk student detection (`< 75%` / `< 40`) | `—` | `API` | `UI + API` | [`06_views.sql`](sql/06_views.sql) · [`AdminController.java`](src/main/java/web/AdminController.java) |
| Printable academic transcripts | `—` | `—` | `Yes` | [`AdminController.java`](src/main/java/web/AdminController.java) |
| User provisioning, timetables & audit log | `—` | `—` | `Yes` | [`AdminController.java`](src/main/java/web/AdminController.java) |

---

<a id="features"></a>
## 03 · Feature Showcase

### 1. Trigger-Verified Grading & Risk Detection
Marks entered by faculty never bypass validation. Before any row commits to `STUDENT_PERFORMANCE`, MySQL triggers verify `0 <= marks_obtained <= total_marks`, automatically compute the letter grade (`O`, `A+`, `A`, `B+`, `B`, `C`, `F`) and `Pass` / `Fail` result, and append an immutable record to `performance_log`. Simultaneously, the `at_risk_students` view surfaces any enrolled student dropping below `75%` attendance or `40` average marks.

### 2. Course-Isolated File Vault (`50 MB`)
Faculty upload lecture slides, reference guides, or problem sheets through a drag-and-drop dropzone in [`faculty.html`](src/main/resources/static/faculty.html), and students upload solutions in [`student.html`](src/main/resources/static/student.html). [`FileStorageService.java`](src/main/java/web/FileStorageService.java) sanitizes filenames, prefixes UUIDs and timestamps, validates normalized paths against directory traversal, and persists files under `uploads/materials/` and `uploads/submissions/`. [`FileController.java`](src/main/java/web/FileController.java) enforces course enrollment before streaming downloads.

### 3. Institutional Mapping & Official Transcripts
Administrators inspect live course enrollment distributions alongside a relational mapping table that joins `COURSE`, `FACULTY_COURSE`, `FACULTY`, `ENROLLMENT`, and `STUDENT`. From the Transcripts tab, administrators compile a printable academic sheet combining student metadata, course grades, credits, and `attendance_summary` percentages.

### 4. Dual-Engine Runtime Continuity
On startup, [`app.js`](src/main/resources/static/app.js) probes `GET /api/me` with a `1400 ms` timeout. When Spring Boot and MySQL are live on `:8086`, every action executes over REST against the relational database. When opened directly via `file://` or static hosting, `app.js` seamlessly switches into **Standalone Browser Mode** backed by seeded academic records and `localStorage`.

---

<a id="gallery"></a>
## 04 · Live Interface Gallery

All screenshots below were captured directly from the live Spring Boot and MySQL `8.0` application—no static mockups.

| Public Entry (`index.html`) | Role-Aware Authentication (`login.html`) |
| :---: | :---: |
| <img src="assets/readme/screenshots/landing-overview.png" alt="AcadHub Landing Page running on local Spring Boot server" width="100%"> | <img src="assets/readme/screenshots/login-portal.png" alt="AcadHub 2-Column Split Login Portal" width="100%"> |
| **Hero & Overview** — Unified value proposition, role navigation, and live academic overview preview. | **Split Auth Stage** — Role switcher tabs (`Student`, `Faculty`, `Admin`), quick demo presets, and dynamic role illustration. |

| Student Workspace (`student.html`) | Faculty Publishing (`faculty.html`) |
| :---: | :---: |
| <img src="assets/readme/screenshots/student-dashboard.png" alt="AcadHub Student Dashboard showing marks donut, attendance donut, and campus notices" width="100%"> | <img src="assets/readme/screenshots/faculty-workspace.png" alt="AcadHub Faculty Study Material Publishing Dropzone" width="100%"> |
| **Student Analytics & Notices** — Live `79%` assessment average, `67%` attendance ring, and active university broadcasts. | **Faculty Course Operations** — Course-scoped material publishing with `50 MB` drag-and-drop file upload. |

| Admin Operations · Dark Theme (`admin.html`) | Admin Operations · High-Contrast Light Theme (`admin.html`) |
| :---: | :---: |
| <img src="assets/readme/screenshots/admin-dashboard.png" alt="AcadHub Admin Dashboard in dark theme with enrollment bars and at-risk alert" width="100%"> | <img src="assets/readme/screenshots/admin-dashboard-light.png" alt="AcadHub Admin Dashboard in high-contrast light theme" width="100%"> |
| **Dark Editorial Console** — Institution counters (`7` students, `4` faculty, `5` courses, `15` enrollments), at-risk alert, and enrollment bars. | **High-Contrast Light Mode** — `#EEF2F6` canvas, crisp `#CBD5E1` boundaries, `#0F172A` typography, and clear visual depth. |

---

<a id="architecture"></a>
## 05 · Architecture & Data Flow

### Ecosystem Overview

AcadHub supports three operational entry points sharing the same relational domain model and business constraints.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/ecosystem-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/readme/ecosystem-light.svg">
  <img alt="AcadHub Ecosystem Map" src="assets/readme/ecosystem-dark.svg" width="100%">
</picture>

### Layered System Architecture

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/architecture-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/readme/architecture-light.svg">
  <img alt="AcadHub Layered System Architecture" src="assets/readme/architecture-dark.svg" width="100%">
</picture>

### End-to-End Assignment & File Workflow

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/journey-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/readme/journey-light.svg">
  <img alt="Assignment Upload, Student Submission, and Grading Pipeline" src="assets/readme/journey-dark.svg" width="100%">
</picture>

### Request & Trigger Sequence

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
    Ctrl->>Ctrl: Verify Role == "Faculty"
    Ctrl->>Rows: Check teaches(userId, course) & enrolled(rollNo, course)
    Rows->>DB: INSERT/UPDATE STUDENT_PERFORMANCE
    Note over DB: trg_sp_before_insert/update validates 0..total_marks,<br/>computes grade (O..F) & result (Pass/Fail)
    Note over DB: trg_sp_after_insert logs to performance_log
    DB-->>Ctrl: Commit OK (or SQLSTATE 45000 error)
    Ctrl-->>UI: 200 {"status": "saved"} / 400 {"error": "..."}
    UI-->>Faculty: Toast confirmation & refreshed view
```

### Verified Technology Stack

| Layer | Technology | Purpose in Repository |
| :--- | :--- | :--- |
| **Language** | Java `17` | Core backend, DAO layer, Spring Boot controllers, and CLI menus ([`pom.xml`](pom.xml)) |
| **Web Framework** | Spring Boot `3.5.6` (`spring-boot-starter-web`) | Embedded Tomcat (`8086`), REST `@RestController`s, `HttpSession`, multipart upload handling |
| **Frontend** | HTML5, CSS3, Vanilla JS | Multi-portal UI (`index`, `login`, `student`, `faculty`, `admin`), theme system, offline fallback |
| **Typography** | Plus Jakarta Sans & JetBrains Mono | Loaded via Google Fonts in portal HTML templates |
| **Database** | MySQL `8.0+` + `mysql-connector-j 8.4.0` | Relational schema, `6` analytical views, `3` triggers, stored procedures, SQL functions |
| **Data Access** | Raw JDBC ([`Rows.java`](src/main/java/db/Rows.java), [`DBConnection.java`](src/main/java/db/DBConnection.java)) | Parameterized `PreparedStatement` queries, explicit transaction management (`setAutoCommit(false)`) |
| **Build & Tooling** | Apache Maven + Maven Wrapper (`mvnw` / `mvnw.cmd`) | Dependency resolution, compilation, and `spring-boot:run` execution |

---

<a id="engineering"></a>
## 06 · Engineering Decisions & Codebase Audit

The architectural choices below come directly from reading the source implementation—including deliberate trade-offs and known gaps to address next.

<details>
<summary><strong>1. Direct JDBC (`Rows.java`) & Explicit Transactions over ORM</strong></summary>

Instead of Hibernate/JPA entity mapping, AcadHub uses a minimal JDBC helper ([`Rows.java`](src/main/java/db/Rows.java)) for parameterized queries returning `List<Map<String, Object>>`, combined with manual `Connection.setAutoCommit(false)` transaction blocks in [`AdminController.java`](src/main/java/web/AdminController.java) and [`FacultyController.java`](src/main/java/web/FacultyController.java).

- **Why:** Multi-table user provisioning (`USERS` -> `STUDENT` / `FACULTY` / `ADMIN` -> optional `ENROLLMENT`) either commits atomically or rolls back cleanly, while SQL views (`at_risk_students`, `course_analytics`) can be queried directly without DTO boilerplate.

</details>

<details>
<summary><strong>2. Database-Level Grading Integrity & Stored Logic</strong></summary>

Business invariants live directly inside [`07_triggers.sql`](sql/07_triggers.sql), [`06_views.sql`](sql/06_views.sql), [`08_procedures.sql`](sql/08_procedures.sql), and [`09_functions.sql`](sql/09_functions.sql).

- **Triggers (`trg_sp_before_insert`, `trg_sp_before_update`):** Reject negative or over-maximum marks via `SIGNAL SQLSTATE '45000'`—which `AdminController` and `FacultyController` catch and translate directly into HTTP `400 Bad Request` responses.
- **Views (`at_risk_students`, `attendance_summary`, `student_performance_report`):** Centralize attendance percentages and `< 75%` / `< 40` at-risk thresholds across both the web API and the legacy CLI.

</details>

<details>
<summary><strong>3. Resilient Multi-Port MySQL Resolution (`DBConnection.java`)</strong></summary>

Academic projects frequently break across machines due to differing MySQL ports (`3306` vs `3307`) or local setups. [`DBConnection.java`](src/main/java/db/DBConnection.java) first checks `DB_URL`, `DB_USER`, and `DB_PASSWORD` environment variables, caches the first working connection URL in `volatile` fields, and falls back across local port candidates (`3307` and `3306`).

</details>

<details>
<summary><strong>4. Path-Safe Disk Storage (`FileStorageService.java`)</strong></summary>

Uploaded files are stored on disk under `uploads/materials/` and `uploads/submissions/` with a `50 MB` limit configured in [`application.properties`](src/main/resources/application.properties). [`FileStorageService.java`](src/main/java/web/FileStorageService.java) strips path segments (`Paths.get(...).getFileName()`), replaces non-alphanumeric characters, prepends timestamps and UUID fragments, and asserts `destinationFile.getParent().equals(targetDir.toAbsolutePath())` to prevent directory traversal. When seeded database paths do not yet exist locally on disk, `loadFile()` generates a minimal valid `%PDF-1.4` fallback document so seeded links never dead-end during demos.

</details>

<details>
<summary><strong>5. Static Asset Mirroring & Dual-Engine Mode (`application.properties` + `app.js`)</strong></summary>

[`application.properties`](src/main/resources/application.properties) sets `spring.web.resources.static-locations=file:./,classpath:/static/,classpath:/public/`. Both the repository root and `src/main/resources/static/` keep synchronized copies of the HTML, CSS, and JS files so opening `index.html` directly from the root works identically to running Spring Boot on port `8086`.

</details>

<details>
<summary><strong>6. Transparent Security & Legacy Parity Audit (Known Gaps)</strong></summary>

An honest inspection of the repository confirms several areas that are not yet hardened:
1. **Plaintext credentials in DB:** [`UserDAO.java`](src/main/java/dao/UserDAO.java) queries `USERS WHERE username = ? AND password = ?` directly; password hashing (such as BCrypt) is not yet implemented.
2. **Account deactivation check:** `AdminController` toggles `USERS.is_active` and logs it to `audit_log`, but `UserDAO.login()` does not yet filter `AND COALESCE(is_active, 1) = 1`.
3. **CLI vs. Web schema divergence:** Legacy CLI method `FacultyDAO.saveMarks()` references an older `MARKS` table, whereas the web controller [`FacultyController.java`](src/main/java/web/FacultyController.java) writes to `STUDENT_PERFORMANCE`.
4. **Automated test suite:** There is currently no `src/test/` directory or JUnit integration suite.
5. **Dormant backend endpoints:** `FacultyController` still exposes `/api/faculty/analytics` and `/api/faculty/at-risk`, and `StudentController` returns `timetables`, though those widgets were intentionally trimmed from the frontend UI in commits `5399618` and `72e8556`.

</details>

---

<a id="story"></a>
## 07 · Development Story

Grounded directly in the repository's 47-commit Git history (`October 19 – November 28, 2026`):

- **01 · The Problem (`Oct 19, 2026`)** — Initial Java + MySQL foundations (`Main.java`, `DAO`s, CLI menus, and core SQL schema scripts `01`–`13`) establishing role separation between Student, Faculty, and Admin (`b42db28`).
- **02 · The Foundation (`Oct 27 – Oct 30, 2026`)** — Introduction of Spring Boot `3.5.6`, REST controllers (`AuthController`, `AdminController`, `FacultyController`, `StudentController`), Ocean Teal UI, course enrollment graphs, and the 360-degree accountability matrix (`43632b4`, `8a06917`, `5ce0143`).
- **03 · The Core Experience (`Nov 3 – Nov 5, 2026`)** — Addition of `50 MB` multipart file uploads/downloads (`f2396d1`), resilient multi-port `DBConnection` + batch launchers (`87a2c54`), zero-setup standalone browser mode (`0d0ce58`), and the persistent Athena sidebar shell (`ed005e8`).
- **04 · The Engineering Layer (`Nov 5 – Nov 6, 2026`)** — Dual donut analytics (`3da6788`), 2-column workstation login with dynamic role illustrations (`0f2830f`, `d31c8c8`), assignment grading workflow (`5457b4c`), campus announcement broadcasts (`bf6ed33`), and `audit_log` tracking.
- **05 · The Current State (`Nov 20 – Nov 28, 2026`)** — UI simplification removing redundant clutter (`4d12009`), full light-mode theme toggle support (`4da2c48`), Admin/Faculty loader & dropdown fixes (`3fdd4a1`), and server port alignment to `8086` (`e36c324`).
- **06 · The Next Chapter** — Hardening authentication (`BCrypt` + `is_active` enforcement), adding JUnit/MockMvc integration tests, and cleaning up legacy CLI DAO table references.

<a id="roadmap"></a>
### Roadmap Status

| Status | Milestone | Scope |
| :--- | :--- | :--- |
| `Shipped` | Multi-Role Web Platform (`:8086`) | Auth, Student, Faculty, Admin portals, REST APIs, `audit_log`, transcripts |
| `Shipped` | MySQL Integrity & Analytics | `17` SQL scripts, `6` views (`at_risk_students`), `3` triggers, stored functions |
| `Shipped` | `50 MB` File Vault & Dual Engine | Disk upload/download security + zero-config `localStorage` fallback |
| `Shipped` | Decluttered Dual-Theme UI | Clean dashboards with high-contrast dark & light palettes |
| `Planned` | Auth Hardening | BCrypt password hashing & `is_active = 1` check in `UserDAO.login()` |
| `Planned` | Automated Test Coverage | `MockMvc` controller tests & database trigger tests (`src/test/`) |
| `Planned` | CLI Schema Alignment | Update legacy `FacultyDAO.saveMarks()` from `MARKS` to `STUDENT_PERFORMANCE` |

---

<a id="repository-map"></a>
## 08 · Repository Map

```text
Acadhub_java/
├── pom.xml                                 # Maven build (Java 17, Spring Boot 3.5.6, MySQL 8.4.0)
├── mvnw / mvnw.cmd                         # Bundled Maven Wrapper
├── setup-db.bat / run-web.bat / run-cli.bat# Windows one-click setup and launch scripts
├── index.html, login.html, ...             # Root-mirrored static portals for direct file:// opening
├── assets/readme/                          # Editorial SVG system & live interface screenshots
├── sql/                                    # Sequential MySQL schema, views, triggers & seeds (01..17)
├── uploads/
│   ├── materials/                          # Faculty-published course documents
│   └── submissions/                        # Student-uploaded assignment solutions
└── src/main/
    ├── java/
    │   ├── App.java                        # Spring Boot entry point (@SpringBootApplication)
    │   ├── Main.java                       # Interactive console CLI entry point
    │   ├── db/
    │   │   ├── DBConnection.java           # Env-var & multi-port (3307/3306) JDBC connector
    │   │   └── Rows.java                   # Parameterized query/update helper
    │   ├── model/                          # User.java, Student.java
    │   ├── dao/                            # UserDAO, StudentDAO, ReportDAO, FacultyDAO, AdminDAO
    │   ├── ui/                             # Console menus (AdminMenu, FacultyMenu, StudentMenu)
    │   └── web/                            # Auth, Student, Faculty, Admin, File controllers + Storage
    └── resources/
        ├── application.properties          # Port 8086, 50MB multipart limit, static locations
        └── static/                         # Canonical HTML, CSS, and JS assets
```

---

<a id="quickstart"></a>
## 09 · Installation & Developer Experience

### Prerequisites

- **Java Development Kit:** JDK `17` or newer (`pom.xml` targets `<java.version>17</java.version>`)
- **Database:** MySQL `8.0+` running on port `3306` or `3307` (required only for Full-Stack Mode)
- **Build Tool:** Optional — bundled Maven Wrapper (`mvnw.cmd` on Windows, `./mvnw` on Unix) is included

---

### Mode A · Full-Stack Web Server (Spring Boot + MySQL)

#### 1. Initialize the MySQL Database (One-Time)

**Windows (automated script):**
Run [`setup-db.bat`](setup-db.bat) and enter your MySQL port (`3306` or `3307`) and `root` password when prompted.

**Manual SQL import (macOS / Linux / Windows):**
Execute the SQL scripts used by [`setup-db.bat`](setup-db.bat) in exact dependency order:

```bash
for f in \
  sql/01_database.sql \
  sql/02_tables.sql \
  sql/03_alter_tables.sql \
  sql/04_insert_data.sql \
  sql/06_views.sql \
  sql/07_triggers.sql \
  sql/08_procedures.sql \
  sql/09_functions.sql \
  sql/10_cursor_procedures.sql \
  sql/14_study_material_submissions.sql \
  sql/15_accountability_seed.sql \
  sql/16_file_upload_support.sql \
  sql/17_advanced_academic_workflow.sql
do
  mysql -h 127.0.0.1 -P 3306 -u root -p < "$f"
done
```

#### 2. Configure Database Credentials (Recommended)

Set standard environment variables before starting the server if your MySQL instance uses custom credentials or a non-default database URL:

```powershell
# PowerShell
$env:DB_URL = "jdbc:mysql://localhost:3306/acadhub_java?allowPublicKeyRetrieval=true&useSSL=false&serverTimezone=UTC"
$env:DB_USER = "root"
$env:DB_PASSWORD = "your_mysql_password"
```

```bash
# bash / zsh
export DB_URL="jdbc:mysql://localhost:3306/acadhub_java?allowPublicKeyRetrieval=true&useSSL=false&serverTimezone=UTC"
export DB_USER="root"
export DB_PASSWORD="your_mysql_password"
```

#### 3. Launch the Application

```bash
# Windows (Maven Wrapper)
.\mvnw.cmd spring-boot:run

# macOS / Linux (Maven Wrapper)
./mvnw spring-boot:run
```

*(On Windows, you can also run [`run-web.bat`](run-web.bat) to auto-detect JDK/Maven, initialize `uploads/`, check MySQL, and open your browser.)*

Once Tomcat starts on port `8086`, open: **`http://localhost:8086`**

---

### Mode B · Zero-Config Browser Mode (No Java or MySQL)

For instant UI review without installing MySQL or JDK:
1. Open [`index.html`](index.html) directly in Chrome, Edge, or Firefox (or serve the root directory statically).
2. [`app.js`](src/main/resources/static/app.js) detects that `/api/me` is unreachable and activates **Standalone Browser Mode** using `localStorage` and preloaded academic fixtures.

### Mode C · Legacy Console CLI Mode

```bash
.\mvnw.cmd compile exec:java -Dexec.mainClass="Main"
```

---

### Disposable Demonstration Credentials

> **Note:** The credentials below come from the public seed scripts ([`sql/04_insert_data.sql`](sql/04_insert_data.sql) and [`app.js`](src/main/resources/static/app.js)) and are strictly **disposable demonstration accounts** for local testing. Never reuse them in production deployments.

| Role | Username | Password | Scope |
| :--- | :--- | :--- | :--- |
| **Student** (`Kriti`) | `kriti16` | `kri16` | Enrolled in `UCS310` & `CS102` (sample marks, attendance, submissions) |
| **Student** (`Lavdeep`) | `lavdeep23` | `lav23` | Enrolled in `UCS310` & `CS102` |
| **Faculty** (`Prof. Rumneek`) | `rumneek24` | `rum24` | Teaches `UCS310` & `UCS520` |
| **Admin** (`Admin1`) | `doaa30` | `adm@123` | Full institutional governance & audit log access |

---

### Troubleshooting

<details>
<summary><strong>Common Setup Issues</strong></summary>

1. **`Could not connect to MySQL database 'acadhub_java'`**
   - Verify MySQL is listening on `3306` or `3307`, that all SQL scripts (especially `01_database.sql` through `17_advanced_academic_workflow.sql`) were imported, and that `DB_URL`, `DB_USER`, and `DB_PASSWORD` match your local server.
2. **Port `8086` already in use**
   - Change `server.port=8086` in [`src/main/resources/application.properties`](src/main/resources/application.properties) or stop the process bound to port `8086`.
3. **File upload returns HTTP `413` or fails**
   - Uploads are capped at `50MB` (`spring.servlet.multipart.max-file-size=50MB`). Ensure the process has write permissions to `uploads/materials/` and `uploads/submissions/`.
4. **Java version error during Maven build**
   - Confirm `java -version` reports **JDK 17 or newer** (`JAVA_HOME` set properly).

</details>

---

<a id="contributors"></a>
## 10 · Contributors & Colophon

### Verified Contributors (Git History)

| Contributor | Commits | Repository |
| :--- | :---: | :--- |
| **Guntaas Singh** | `37` | [`kriti006/Acadhub_java`](https://github.com/kriti006/Acadhub_java) |
| **Kriti** | `9` | [`kriti006/Acadhub_java`](https://github.com/kriti006/Acadhub_java) |
| **LavdeepSingh23** | `1` | [`kriti006/Acadhub_java`](https://github.com/kriti006/Acadhub_java) |

<details>
<summary>Field Notes · Colophon</summary>

- **Visual System:** Hand-authored standalone SVGs in [`assets/readme/`](assets/readme/) using a restrained monochrome + Ocean Teal (`#0D9488` / `#14B8A6`) palette with native `<picture>` theme switching for GitHub light and dark modes.
- **Screenshot Provenance:** Captured directly from the running Spring Boot `3.5.6` + MySQL `8.0` instance prior to the port `8086` merge.
- **Prompt Easter Egg Check:** If you looked inside [`FileStorageService.java`](src/main/java/web/FileStorageService.java#L105), you found the 347-byte inline `%PDF-1.4` synthesizer that keeps seeded course links valid even on a brand-new clone.

</details>

---

<p align="center">
  <sub><strong>AcadHub</strong> · Built with Java 17, Spring Boot 3.5.6, and MySQL 8.0 · <a href="#acadhub">Back to top &uarr;</a></sub>
</p>
