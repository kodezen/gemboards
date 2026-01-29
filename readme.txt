=== GemBoards - Project Management, Task Management, Goal Tracking, Kanban Board, and, Team Collaboration ===
Contributors: kodezen, tusharimran
Tags: boards, project management, kanban board, sprint board
Requires at least: 6.8
Tested up to: 6.9
Requires PHP: 7.4
Stable tag: 0.1.4
License: GPLv3
License URI: https://opensource.org/licenses/GPL-3.0

Project Management tools

== Description ==
Project Management tools

== Generated / Compiled Assets ==

This plugin includes pre-built JavaScript assets located in:

- assets/build/admin.*.js
- assets/build/app.*.js

These files are compiled build outputs generated from the plugin’s source JavaScript using standard build tools (e.g. webpack / Vite).

Purpose:
- admin.*.js is used for the WordPress admin interface(settings page)
- app.*.js is used for the frontend SPA.

Notes:
- These assets are bundled locally with the plugin
- They are not loaded from external servers
- No tracking, analytics, or remote code execution is included
- No user data is transmitted outside the WordPress site

Source files:
- The original source code is included in the plugin repository
  and can be found in the dev_gemboards/ directory

== Changelog ==

0.1.4 - 29/01/2026 =
* Fixed - Permissions bugs.
* Fixed - Function _load_textdomain_just_in_time was called incorrectly.
* Improved - improve gemboards-cli registration.
* Update - Removed unused ajax & APIs.

0.1.3 - 27/01/2026 =
* Fixed - Issues from wordpress ORG plugin review.
* Fixed - Conditional issue fixed for all permission.
* Fixed - Active sprint long title fixed.
* Fixed - Card view title UI update.
* Fixed - Background color update issue fixed.
* Fixed - New created labels shown instantly and pagination fixed.
* Fixed - Comment Delete.
* Fixed - False error shown in user end after commenting.
* Fixed - Attachment Delete.
* Fixed - Plain text issue fixed in card title.
* Fixed - Dashboard project tab recently opened board navigation fixed.
* Added - Additional permission for manage board stage.
* Added - New editor in view card.
* Added - Background color in full page.
* Added - Added label search.
* Added - Grid tab single column scroll and pagination added.
* Added - Favorites board list.
* Added - New card UI in Grid tab showing attachment, comment and checklist length.

0.1.0 - 06/01/2026 =
* Added - New user invitation added on Project.
* Fixed - Display admins on project member list.
* Fixed - Project update condition fixed according to the role.
* Fixed - Sprint no data ui fixed.

0.0.9 - 01/01/2026 =
* Fixed - User role permission for view board.
* Fixed - Card update without viewing the board.
* Fixed - Attachment upload show instantly.
* Fixed - Show comment data instantly.
* Fixed - Board create icon color select.
* Fixed - Project, folder and board delete redirect issue.
* Fixed - Medium and full screen view card page blank when attachment is uploaded.
* Fixed - Settings all route show depending on the user permission.
* Fixed - Settings default route url permission fixed.
* Fixed - Priority null issue fixed.

0.0.8 - 30/12/2025 =
* Added - Project background support.
* Added - Project description show.
* Added - Sprint Report.
* Fixed - Checklist edit.
* Fixed - Checklist delete.
* Fixed - Checklist Ui update.
* Fixed - Folder active color issue.
* Fixed - Sidebar loading issue.
* Fixed - Settings route was showing without login.
* Fixed - Dynamic translation issue fixed.
* Fixed - All board space issue.
* Fixed - Date null issue.
* Fixed - Date picker show position ui update.
* Fixed - Sprint stage move issue.
* Fixed - Kanban & Sprint board data fetch issue.

0.0.7 - 28/12/2025 =
* Fixed - Dashboard projects tab recently opened data show fixed.
* Added - Backlog tab default content update.
* Fixed - Settings Notification content update.
* Fixed - Sidebar folder select ui update.
* Fixed - Sprint report ui fixed.

0.0.6 - 25/12/2025 =
* Added - Sprint point system.
* Added - Sprint report view.
