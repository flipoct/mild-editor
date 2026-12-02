# Changelog

## 1.24.1

- **The problem browser opens again after restarting Mild Editor.** Quitting now closes auxiliary windows, including a hidden drawing board, and releases the browser profile for the next launch.

## 1.24.0

- **The drawing board is a panel of the workspace, beside the code.** It no longer covers the editor: it is dragged and resized like the other panels, or put in a window of its own on another screen (Settings → Appearance). A **Board** chip in the status bar shows and hides it either way, and a board that was up when the app closed comes back.
  - The board window has one close button, can show the app window's wallpaper (a switch in its title bar and in Settings), and is dragged by the whole of its title bar.
  - A narrow board folds its tools onto more rows, and the board list steps aside.
- **A contest's submissions on a timeline.** The contest board's **Timeline** button (or the command palette) lays the contest out on its clock: a row per problem with a mark for every submission the judge timed — its verdict told by shape and colour — each problem's solve time, rejected tries and penalty, and the solves adding up below. Hover a mark for its verdict, time, whose it was and how it counted.
  - **In a shared room** every member's submissions are on it together, each with the judge handle it came from.
  - **Scoring follows the judge's clock**, on the board as on the timeline: a problem is solved at the judge's time of its first AC (when the editor saw it only for a judge that gives no time, such as DOJ), each rejected try before it costs 20 minutes, a compile error costs nothing, and submissions after the end are shown greyed but not counted.

## 1.23.1

- **A drawing board can have a window of its own**, beside the code instead of over it, as the problem browser can. **Settings → Appearance → Drawing boards open** chooses over the editor or in a window, and the button beside a board's close button moves it there and back. The window has the whole board: the board list and search, every tool, PNG export and the tablet. It switches boards instead of opening more windows, and closing it only hides it. The editor window still holds the board, so saving, shared rooms and tablets work as before.
- **Disconnect** in the tablet panel now ends the pairing in the panel too. The button used to stay green and the old QR code stayed up.

## 1.23.0

- **Drawing boards are a whiteboard of their own, alone at the computer as much as with a tablet or a room.** Beside the pen and the eraser there is now a select tool (move, resize, rotate, Alt+drag to copy, bring forward or back), a pressure-sensitive pen, a highlighter, writing with formulas (`$x^2$` in a line, `$$…$$` on its own, laid out by KaTeX), rectangles and ellipses with a fill, lines and arrows, and pictures — pasted, dropped or picked, a large photo scaled down as it goes in. The style of what is selected or drawn next is set beside the board.
  - **Undo and redo** (`Ctrl+Z`, `Ctrl+Shift+Z`) take back only what you did, so they are right in a room where others draw too. Copy, cut, paste and duplicate work within a board and between boards, pictures included.
  - **The board list** beside the canvas shows the workspace's boards and searches their names and what is written on them; it folds away and back with its arrow or `Ctrl+\`. **Save as PNG** and **Copy as PNG** export the board, or what is selected, formulas included. `?` shows every shortcut.
  - A tablet gets the very same tools, and everything — writing, shapes, pictures — is drawn for everyone in a room and on every tablet at once.
  - Boards are saved in a new format, with their pictures inside; boards drawn before are opened as they were.
- **Popups stay on top.** With a wallpaper, the File menu no longer opens behind a docked explorer, and the status bar no longer covers the explorer's menus.
- **The update notice shows with the problem browser docked on the right.** It moves beside the page, and when there is no room the page steps aside while the notice is up.

## 1.22.0

- **BOJ (acmicpc.net) is supported** beside AtCoder, Codeforces and DOJ.
  - Import a problem with its samples and time and memory limits from `/problem/<id>`, or every problem of a contest, workbook or `/step/<n>` page (up to 30). A contest's own problems, which are not public, are read through the problem browser's login.
  - Auto-submit fills the submit page (language and code) and presses Submit, for the problem set and for contests.
  - Verdicts come from the status page for the BOJ handle set in Settings: AC, WA, PE, TLE, MLE, OLE, RTE, CE and partial scores.
  - BOJ has its own template (`templates/boj.cpp`, `.py`), explorer filter and `BOJ/` folder, and shows in Discord status.
- **DOJ auto-submit works again.** DOJ's IDE turned its language list into a custom dropdown, and a problem limited to some languages first shows a button to reveal them; both are handled.
- **An import, a new file or a copy opens in its own tab again.** Since 1.20.0 the editor could show the first tab instead, and the problem panel then followed that tab to another problem.

## 1.21.2

- **Unsaved tabs are asked about before another workspace opens.** Opening or creating a workspace with unsaved changes shows Save and continue / Continue without saving / Cancel; it used to drop the changes.
- **A file deleted or renamed outside the editor is marked "deleted" on its tab.** Autosave leaves it alone, and saving it yourself asks whether to write it again; written again, it gets its tests back.
- **Settings backups carry the templates and snippets in the library folder**, not the copies left from before 1.21.0, and restoring one puts them back in the folder.
- **A contest import skips only the problems already in that contest's folder.** One that sits in another folder (the problemset, an earlier round) is imported into the contest too.
- A tab opened while a save ran stays open, and one closed meanwhile does not come back. "Save and close" no longer undoes the save it made.
- **Python reads and prints UTF-8 on Windows** (`-X utf8`), so Korean input and output are no longer mangled by the console code page, and packages installed with `pip install --user` are found again.
- **C++ compiles under a non-ASCII user name on Windows.** MinGW GCC before 13 could not open `C:\Users\김…` paths: the source and the program are passed relative to the problem's folder, and its temporary files go there too.
- On Linux, file names that differ only in case are two files; Windows and macOS still treat them as one.
- Renaming a snippet to another case (`Segtree` to `segtree`) no longer deletes it.
- The stress tester compares outputs as the test panel does: trailing spaces, CRLF and number tolerance agree.
- Codeforces samples keep their leading spaces and blank lines. AtCoder problems get the letter shown in their title, a contest import skips a task that fails instead of stopping, and a submission made in a joint round links to the contest it was made in.
- Up to 200 tests run at once (was 30), with a clear message past that. A compiler that rejects `-std=c++23` falls back to an older standard.
- Enter in the close-tab dialog saves and closes; on a focused button it presses that button. On Windows and Linux, Ctrl+, opens Settings, Ctrl+B and Ctrl+Shift+B toggle the explorer and the test panel, Ctrl+. stops a run, Ctrl+Alt+1/2 pick the test or interactive panel and Ctrl+Alt+R reveals the file.
- A chosen code font is no longer reset before the system's font list has loaded.

## 1.21.1

- **Each file shows once in the explorer.** On Windows and macOS a problem imported into a judge's folder spelled in another case than the one on disk (`Codeforces/` and `codeforces/`) was listed twice. A save now finds it either way, and the next rescan folds a doubled entry into one, keeping its tests and verdicts.
- The 1.21.0 notes no longer list the m twice.

## 1.21.0

- **Templates and snippets are files**, in a folder of your choosing: `templates/default.cpp`, `templates/atcoder.py` and the like, `snippets/<name>.cpp` or `.py`, and `snippets/order.json` for their order. Edit them in any editor, keep them in git or a synced folder, carry them to another computer with it. The folder is in the app's own data unless Settings → Template or Snippets points it elsewhere; an empty folder gets a copy of what you have.
  - A file changed outside the editor is picked up when you come back to it, and Save in Settings writes only what changed.
  - A judge without a template of its own uses your default template before the built-in one.
  - Templates and snippets kept by an earlier version are moved into the folder the first time it opens. Paths that belong to one computer (this folder, the chosen Python and compiler) no longer travel in a settings backup.
- **The m is back** as the app's mark, in the theme's accent; a picture chosen in Settings → Appearance still takes its place.
- **Quieter chrome.** Run is the one button filled with the accent, the test panel's modes read Tests / Interactive / Terminal without being cut off, the status line speaks the interface's language, and spacing sits on a 4px grid.
- **Test cards keep their place after a run.** A card shows its input, its expected output and then the result; the list keeps its order, and every card stays open or folded as it was.

## 1.20.0

- **Choose the Python and the C++ compiler**, in Settings → Languages: every Python the computer has (PATH, Homebrew, pyenv, uv, python.org, Xcode, PyPy) and every C++ compiler, with the C++ standard. The run bar switches Pythons in one click. A Python can also be installed into the editor itself: a standalone CPython build, the one uv uses, checked against its release's SHA-256 sums, that changes nothing else on the computer.
  - With nothing chosen, a Mac takes the Python a terminal would, Homebrew's for instance, rather than Apple's 3.9, which came first on an app's PATH and has no `match`. Interpreters run by their real executable, never through a launcher.
- **No TLE on the first run.** macOS and Linux timed a run by the wall clock, so reading the interpreter back from a cold disk counted against the time limit. A run is now timed by the program's CPU time there too, as on Windows, and the interpreter is started once off the clock when a Python file comes to the front.
- **Snippets come first among the completions**, completed by their name alone; `snippet::` is gone. The arrows in Settings → Snippets set their order among themselves, and the ordering can be turned off there.
- **Discord activity status**, off until turned on in Settings → Discord: the problem and its judge, the language and its version, a contest's solved count and time left, the teammates in a room. Both lines are templates with placeholders, every part can be hidden, and a card like Discord's own shows the result as it is typed.
- **An app icon of your own**: any picture, from this computer or an https address, becomes the window's, the Dock's and the title bar's icon. One given by its address is Discord's big picture too.
- Opening a judge's problem page in the browser brings the file already made for it to the front: no import, no "open the existing file".
- **Saving no longer holds the window up.** Commands that touch files or start processes run off the main thread, a save leaves out tests already on disk, and a keystroke does less work.

## 1.19.1

- **Three more themes**, from their VS Code themes: **One Dark Pro**, **GitHub Dark Dimmed** and **Everforest Dark**. They colour the interface and the code, and work with any style. The code colours are the themes' own; a few interface colours are moved only as far as small text, buttons and verdicts need to stay readable.
- The C++ mark beside a file has white letters standing on its hexagon. Its letters were cut out, so the panel showed through them and the mark changed with the theme.
- Opening the editor no longer announces an old DOJ verdict as if it had just been judged. DOJ does not date its submissions, and its public status page leaves out contest submissions that the logged-in page lists: an AC read from one after nothing was found on the other looked new. Only answers from the same page are now compared.

## 1.19.0

- **The workbench is laid out around a run.** The title bar holds where you are, one field that opens quick open and the command palette, and beside **Run** everything that decides a run: the language, the compile profile and **Submit**. New, open, save and import are in a **File** menu on Windows and Linux; macOS keeps them in its menu bar. During a contest the clock sits in the title bar and the board opens beneath it.
- **Results lead with the outcome.** After a run the test panel says in words how many passed and which failed. Failures come first and the first one opens by itself, a wrong answer at its diff with the input and expected output folded beneath. Each case shows its verdict beside its name, and a case not yet run says so.
- **A Style setting**, beside the theme: the theme sets the colours, the style sets the form. **Mild**, the default, is soft and rounded; **Instrument** is square and dense, with labels in the code face; **Paper** sets headings in a serif and rules the lists.
  - Every control shows a focus outline, verdict colours read on the light theme too, no text is smaller than 11px, and animation stops when the system asks for less motion.
- Tabs show the judge's verdict, and an unsaved tab shows a dot in place of its close cross. Import closes the tab row. **Insert snippet** is in the command palette, and the explorer's sort and filter fold behind a button in its header.
- A first start lays the panels out as files, code, results at their default widths. It used to split them in turn.
- **A program that floods its output no longer freezes the window**, nor Stop with it. An output far longer than the expected one arrives cut short, with its full size: it is a wrong answer either way, and a checker still reads all of it. The output box shows the first 2000 lines, the diff 400 rows from just before the first difference, and the interactive transcript its last 1000 lines, each saying how much it leaves out.
- In the template and snippet editors, Ctrl+Z after switching drafts no longer brings the previous draft back into the one shown. Saved, that could leave a C++ template holding Python.

## 1.18.1

- A Mac can join a shared room on another computer. It could not before, over the same Wi-Fi or Tailscale, and said the room could not be reached: the Mac app now connects through a loopback tunnel of its own.

## 1.18.0

- **ICPC rule: one keyboard**, when opening a shared room. Everyone can read every file, but only one member writes code at a time, as at an ICPC contest. The keyboard is free again once its holder has typed nothing for 5 seconds; while a teammate has it, shared files are read-only, a banner over the editor names who is writing and counts down, and the status bar shows whose keyboard it is.
- **Drawing boards.** A `.board` file (**New drawing board** in the command palette) opens as a canvas in the editor's place: a pen in six colours and three widths, an eraser that takes whole strokes, moving, zooming and showing everything. In a shared room, every board in the shared folder is drawn on by everyone at once; drawing is not writing code, so the ICPC rule leaves it alone.
  - **Draw from a tablet or phone**, with nothing to install: the board shows a QR code, and a tablet on the same Wi-Fi opens a page served by this computer. From another network the router is asked to let it in (UPnP), or a VPN such as Tailscale works.
- **Panels on a grid, as in VS Code.** Drag a panel by its grip: onto the outer third of another to split that panel on that side, onto its middle to swap the two, or against the border of the workspace to run it along that whole side. A hidden panel comes back where it was, double-clicking a divider evens out its neighbours, and Escape calls a drag off. The layout you have is carried over.
- **Judging closer to the judges.**
  - A space at the end of a line, as `cout << x << ' '` leaves, is no longer a WA.
  - Tests of several megabytes run, and printing a lot is no longer a runtime error (input up to 32 MB, output up to 16 MB).
  - On Windows a memory limit is a hard cap and going past it is an MLE at the limit; time is CPU time, so a virus scan of the freshly built program is no TLE (times shown are lower for it); and stopping a run stops everything it started.
  - C++ programs get a 256 MB stack, as on Codeforces and AtCoder, so deep recursion they accept runs here too.
- **Your work is kept safer.**
  - `.mild-editor.json` is written whole or not at all, and a damaged one is kept as a backup instead of being replaced by an empty one.
  - A file gone for a moment (a `git checkout`, an editor that saves by replacing) keeps its tests when it comes back.
  - A file changed in another editor is no longer overwritten by its untouched tab here; the tab follows the file.
  - A source file that is not UTF-8 no longer stops the workspace from loading.
- clangd shows its diagnostics in folders with a space or Korean in the name, starts again if it stops, and keeps the `.clangd` it wrote up to date (a `.clangd` of your own is left alone).
- The problem page stays over its panel when the panel moves without changing size, and the precompiled header is tried again after a failed build instead of being turned off for good.

## 1.17.0

- **Shared rooms: work on a folder together** (**Share** in the status bar). Open a room on a folder of your workspace and send a teammate the invitation — one line. They get a copy of the folder in their own workspace, and from then on it is the same for everyone in the room: what is typed appears as it is typed, with each other's cursors, and new files, renames, moves, deletions, empty folders, test cases and a problem's source go both ways. Everyone saves their own copy; when the room ends, everyone simply has the folder.
  - The room runs on the computer of whoever opened it and ends when they leave. Nothing goes through a server of ours; what is sent is encrypted with a key made from the invitation.
  - For teammates on another network the router is asked (UPnP) to let them in, and the room says whether it did. Where it does not — many school, office and mobile networks — a shared VPN such as Tailscale works, or a `mild-relay` server (in this repository) under **Advanced**.
  - A deletion is a deletion for everyone, unsaved edits included. Deleting the shared folder itself, or opening another workspace, only takes you out of the room.
  - **AC for one is AC for all.** A verdict from the judge shows for everyone in the room, and a later rejection does not take an accepted one back.
  - A shared file's language can be switched, after a question, since that replaces the code on every screen.
- Old verdicts are no longer announced as news after start-up. A notice now needs a submission made while the editor was running; a verdict that only arrives late — DOJ is asked about a few problems at a time — is taken in silently.
- Switching a file between C++ and Python no longer shows the template's `${cursor}` and `${title}` as code, and `${filename}` is the name the file has in that language.

## 1.16.0

- **DOJ contests through your own session.** A running DOJ contest shows its problems and its submissions only to the participant who is logged in. With the problem browser open and logged in, the editor now reads them there: verdicts come from *my submissions* (one request per poll), and a contest, a category or a virtual contest imports as a whole, in the page's order and with its letters. Logged out, or with the browser closed, it reads the public pages as before.
- **Contest mode on import** (**Settings → online judges**, off by default). Importing a running contest into its own folder starts contest mode on that folder with the contest's own clock and opens the board. A contest that is over, has not begun or has no known schedule is left alone, with the reason in the status bar.
- **The first problem first.** A contest arrives a problem at a time: the first opens as soon as it lands and the rest are added behind it.
- **Scores.** A full score shows as AC, zero as WA, anything between as **PAC 94/100**, in full wherever a verdict is shown. A full score counts as solved.
- AtCoder titles no longer pick up the *Editorial* button of a finished contest, which also ended up in the filename.
- Codeforces: when Cloudflare asks for a browser check, the import goes to the problem browser, where your own session passes it, instead of to a third-party reader. Every example of a problem is imported, not only the first.
- DOJ problems reached through a contest link import, and are named by problem number.
- Two imports that overlapped could give two files one name, after which every save failed with "Duplicate filename". Imports now run one at a time.
- Competitive Companion in the problem browser repairs itself after a build older than 1.10 has run against the same profile. It used to stop answering for good.
- The contest board opens beside a problem page docked at the left instead of hiding it, and scrolls its tiles on a long contest.
- Windows: a precompiled `bits/stdc++.h` that 32-bit MinGW cannot load back is rebuilt, or dropped, instead of failing the compile; and a compiler message in the system's own language is readable.
- Open files follow the order arranged by hand in the explorer.
- Under the hood: the editor's two largest source files were split up, and typing no longer makes the explorer re-sort or the whole window redraw twice.

## 1.15.0

- **Checkers.** A problem that accepts more than one answer can carry a checker, `<problem>_checker.cpp` or `.py`, called as `checker <input> <output> <answer>` the way testlib calls one: exit 0 accepts, anything else rejects, and what it prints is shown with the verdict. **checker** above the test cases writes a starter and opens it, then turns the checker off and on per problem. The counterexample search asks the checker too.
- **Command palette.** `Ctrl+Shift+P` (`⌘⇧P`) finds any command by name, in English or Korean, with its shortcut beside it. `>` in *Go to file* switches to it. On macOS both are in the View menu.
- **Terminal.** A built-in terminal in the side panel, beside *Test cases* and *Interactive*: your shell (a login `$SHELL` on macOS and Linux, PowerShell or `cmd` on Windows) on a real pseudo-terminal, in the workspace folder. ``Ctrl+` `` shows and hides it. While it has the keyboard, keys like `Ctrl+P` and `Ctrl+W` go to the shell. xterm.js is loaded only when the terminal is first opened.
- **Edits are saved automatically**, a second after typing stops. **Settings → appearance** turns it off.
- The test panel heading shows passed out of all tests, green only when every one passed.
- An edit typed while a save was on its way stays marked modified. The save used to mark the tab saved with text it had not written.
- A checker, generator or brute force no longer shows up on the contest board as a problem.
- A run that fails before any test starts — a checker that does not compile, say — shows the editor's message on the tests instead of "Execution failed".
- The explorer's context menu and the unsaved-changes prompts are in Korean when the interface is; closing a modified tab offers **Save and close**.

## 1.14.0

- DOJ submissions go through the problem's IDE page (`/problems/<n>/ide`), where DOJ moved its submit form. The editor opens that page, waits for the IDE to load its files, picks the language (C++ keeps the standard already chosen, otherwise the newest; Python goes to PyPy), puts the solution in the entry file marked `main` and checks that exactly that source is what the form will send. A contest problem keeps its `?contest=` link, so it is submitted to the contest. The older dialog on the problem page is still filled if DOJ shows it.
- A new mark. The serif `m` gives way to a mild chili, on the same rounded tile in the theme's colours: in the title bar, on the welcome screen, and as the window, taskbar and installer icon.
- "Really submit" presses the judge's button at most once per page, even when the editor retries a check that was slow to answer.

## 1.13.0

- Language marks. The `C++` and `Py` badges beside a filename are now the C++ and Python logos in their own colours, from [Devicon](https://devicon.dev) under MIT.
- Arrange files by hand. Dropping a row between two others in the explorer puts it there and switches the sort to **my order**, which is saved with the workspace. Dropping it on a folder still just moves it.
- Files added, renamed or deleted outside the editor are picked up. `.mild-editor.json` was only reconciled with the folder when the workspace opened, so anything another program put there stayed invisible until a restart; the explorer now rescans when the window comes back into focus, and its header has a button for it.
- `Ctrl+Shift+T` (`⌘⇧T`) reopens the tab closed last. `Del` deletes the selected explorer row on Windows and Linux, as `⌘⌫` already did on macOS.
- After an update installs, the new build opens with the release notes of the version it just became.
- **Find a counterexample.** Beside *Add test*: a generator and a reference solution run against the open file on random inputs until their answers differ, and the case that separated them can be kept as a test. Both helpers are files named after the problem — `B_Exit_Order_generator.cpp`, `B_Exit_Order_bruteforce.cpp`. Each dropdown starts on the one already written, in either language, or on **Create**, which makes it when the search is started and not before. Outputs are compared by the same rule the test cases use.
- `Ctrl+P` (`⌘P`) opens a file by name, which beats scrolling an explorer with hundreds of problems in it.
- **Settings → updates → backup** exports snippets, templates, themes, judge handles and compile flags to one file, and imports them back. They lived only in the app's own storage, which no backup reached and a reinstall could empty.
- Every verdict a judge reports is kept with the problem, not just the latest. The contest board marks rejected tries on each problem and the footer totals the ICPC penalty.

## 1.12.0

- Move files and folders. Drag a row of the explorer onto a folder (or onto the empty space, for the workspace root), or use **Move to…** in its context menu. Open tabs, saved tests, folded folders and a running contest's solve times follow the move.
- A contest no longer needs a workspace of its own. **Start a contest** now asks which folder the problems come from and shows them; click one to leave it out. Problems imported into the folder later still join.
- Submission results are announced. When the judge's verdict on a new submission arrives, a notice appears in the editor whichever file is open; clicking it opens that problem. Results already there when a problem is first seen are not announced.
- The contest board stays inside its popover: a long folder name in the footer used to stretch the board past it. Problems already accepted before the clock started are no longer marked solved at 0:00:00; only a newer submission counts.
- On Windows the close button answers from the very corner of the screen. A window that started maximised kept a resize border along the top edge, which took the pointer before the title bar could.
- The delete button on explorer rows is gone; **Delete** stays in the context menu and on the keyboard.

## 1.11.1

- DOJ's submit dialog is filled again: the site moved to a CodeMirror build that hangs the editor off the content element as `cmTile` instead of `cmView`, so the source was not placed and a real submit stopped at the *source* check.
- The panel's import button tells Competitive Companion which port this copy of the editor listens on, and the extension posts there and nowhere else. Before, the extension only posted to its built-in ports, so a port set in **Settings → online judges** was ignored, and with two copies of the editor open the other one could receive the problem.
- A rewritten Competitive Companion bridge takes effect on the next start. Chromium kept serving the previously registered worker, so an updated bridge kept running the old code until the profile was cleared.

## 1.11.0

- `Ctrl+Shift+Enter` (`⌘⇧↵` on macOS) submits the file to its judge, the same as **Submit** in the title bar; *Run → Submit* on the macOS menu. Starting an interactive run moved to `Ctrl+Alt+Enter` (`⌘⌥↵`).
- **Really submit** in **Settings → online judges**, off by default. On, a submission does not stop at the filled form: the editor checks that the form holds this problem, a language of the file's family and the file's exact source, then presses the judge's own submit button and reports the result in the status bar. A check that fails presses nothing and says which one. AtCoder, Codeforces and DOJ.
- Submitting to DOJ opens its submit dialog and fills the editor and language there, instead of expecting the dialog to be open already.

## 1.10.0

- A redesigned interface. One set of design tokens drives every surface, so the seven themes reach all of it; text is no smaller than 11px and monospace is kept for code and test data; glyph buttons are replaced by one icon set. The title bar shows the workspace and file as a breadcrumb and gains **Run** and **Submit**; tabs size to their names and carry a language badge; test cases are cards with the status on the left and the verdict on the right; the Explorer's new-file and new-folder buttons moved into its header; Settings has a sidebar instead of a row of tabs.
- Per-problem limits. The time and memory limits Competitive Companion reports are stored with the file and used by the runner, and both can be edited above the test cases. Each test shows its peak memory beside its time, and a run past the memory limit is an `MLE`.
- Floating-point tolerance. When the expected output holds a decimal, an answer within an absolute or relative error of 1e-6 is accepted; integers, words and spacing are compared exactly as before. **Settings → build & judging** changes the tolerance or turns it off.
- Compile profiles. **Release** (`-O2`) and **Debug** (checked containers, warnings, `-DLOCAL`, and the sanitizers where the toolchain has them) are one click apart in the status bar, and their flags are editable in **Settings → build & judging**. A Debug run gets three times the time limit.
- `bits/stdc++.h` is precompiled once per compiler and profile and reused, which takes a typical compile from seconds to a fraction of one. GCC only.
- Compiler warnings from a successful build are marked in the editor, and a sanitizer report or a Python exception marks the line it names without hiding the test's output.
- **Submit** opens the judge's own submit page in the problem browser with the problem, language and source filled in (AtCoder and Codeforces); you review it and press the judge's button. For other judges the solution is copied to the clipboard and the problem page opens.
- A DOJ contest URL (`doj.kr/ko/contests/<slug>`) imports the whole contest, lettered `A`, `B`, … in the contest's own order and filed under the contest's name, like AtCoder and Codeforces. DOJ shows a running contest's problems only to a logged-in participant, so this covers contests whose problems are public.
- **Submit** also fills DOJ's form, which sits on the problem page itself, and works with the problem browser in its own window.
- Contest mode. The timer in the status bar starts a countdown and opens a board of the problems in the current folder; a problem is marked solved, with its time, when the judge reports AC.

## 1.9.1

- In window mode, switching to another file changes the page in the problem window without bringing the window forward or taking the keyboard from the editor. A page that finishes loading no longer takes focus either, in the panel or the window.
- Browser shortcuts work with the problem page focused: `Ctrl`/`Alt` with the left and right arrows go back and forward, `F5` and `Ctrl+R` reload, and `Ctrl+F5`, `Shift+F5` or `Ctrl+Shift+R` reload past the cache. (`⌘` in place of `Ctrl` on macOS.)

## 1.9.0

- The problem browser can be a window of its own. **Settings → problem browser → placement** switches between the panel in the workspace and a separate window with the app's own title bar, which can go on another screen; the status-bar chip, *View → Problem Browser* and `Ctrl+W` show and hide it either way, and the window carries the same toolbar and import button.
- `Ctrl+W` closes what has the keyboard: the problem browser when its page or URL field is focused, otherwise the file in the editor, and typing resumes in the file that takes its place.
- Panel dividers are twice as wide to grab, and the strip over the problem page, which the native view used to cover, can be grabbed too.
- Dragging a divider moves it as far as the pointer moves. It used to run ahead by the number of panels' worth of weight, so the problem panel shot across the window from a small drag.
- **Settings → problem browser** scrolls, so a long extension list no longer runs off the page.
- Windows: `npm run build:cef:win` runs its staging script through Windows PowerShell rather than `pwsh`, which not every machine has.

## 1.8.1

- macOS: open in full screen instead of a window sized to part of the display. The `maximized` setting in the window config has no effect on an undecorated macOS window, so it opened at 1280×800 in the middle of the screen every time.

## 1.8.0

- Panels can be stacked as well as placed side by side. The workspace is now a set of columns, each holding one or more panels top to bottom, so the problem page can sit under the code rather than beside it.
- Drag a panel by the grip in its top-left corner, or by its chip in the status bar, and drop it against the edge of another panel: the left or right half puts it in a column of its own, the top or bottom half stacks it in that panel's column.
- Resize in both directions. The divider between two columns still sets their widths, and a new divider between stacked panels sets their heights. A pair keeps its combined size, so the rest of the workspace does not move.
- The layout popover is gone: dragging covers every move it offered. The status-bar chips are now only for showing and hiding panels, and **Settings → appearance** (or *View → Reset Panel Layout* on macOS) restores the default arrangement.
- Panel sizes are now shares of the window rather than pixel widths, so a layout keeps its proportions when the window is resized. Widths set in an earlier version are carried over once.
- The problem panel comes to Windows. The installer ships the embedded Chromium next to the executable, so the panel, its import button and the extensions work as on macOS; the portable build becomes a zip with the runtime beside the exe. Chromium derives an unpacked extension's id from the UTF-16 form of its path on Windows, and the editor now does the same, so Tampermonkey's user-script switch lands on the right extension there.
- Closing a tab with `Ctrl+W` now returns to the tab that was active before it, and to the left neighbour when there is none, instead of jumping right except at the end of the strip.
- The problem panel and the panel chips follow the selected theme. They had shipped with their own fixed greys, so a light theme left a dark toolbar.

## 1.7.1

- Add **file imports into folders** in **Settings → online judges**, off by default. With it on, an imported problem is filed under its judge — `AtCoder/C_Remove_and_Append.py` — and a contest gets a folder of its own inside it, so a whole contest arrives as `Codeforces/Codeforces Round 1117 (Div. 2)/A_Watermelon.py`. Problems from the import dialog, from a contest URL and from Competitive Companion all follow the setting. Files already saved stay where they are.
- Show only the file name on a tab, with the full path in its tooltip, so a file inside a folder does not stretch the tab strip.
- The development build now works in its own scratch folder instead of whatever workspace was last opened, so trying an import while developing cannot write into real work.

## 1.7.0

- Add a problem panel: a real Chromium window inside the editor that opens the problem page next to the code, with back, forward, reload and an address field. It follows the file you are on, so opening an imported problem shows its page.
- Ship the judge extensions with the app. Competitive Companion (a build that also parses doj.kr) is built in, and Carrot and Tampermonkey are installed on the first start. **Settings → problem browser** installs AtCoder Better! into Tampermonkey with one click, and any other Chrome Web Store extension by link or id.
- Import from the panel with its `import` button: the page you are reading becomes a file with its sample tests, and a contest page imports every problem at once. Without the extension the built-in importer still handles AtCoder, Codeforces and doj.kr.
- Arrange the workspace panels in any order and fold each of them away, from the `⇄` button in the status bar or `Alt`+`←`/`→` on a panel chip. The order is remembered.
- Set the code font size in pixels in **Settings → appearance**, independently of the interface scale.
- macOS: the problem panel is bundled with the app, so it works in the installed release with no extra setup. Windows and Linux show the panel as unavailable for now.

## 1.6.2

- Fix update checks that failed with a network error on some connections: GitHub hands out four addresses for its release host and the check gave up after 15 seconds, while an unreachable address alone costs 21 seconds to abandon. Each connection attempt is now capped, so the next address is tried and the check finishes in about a second.
- Apply the same cap to problem imports and judge-status refreshes, which could stall the same way when a judge's hostname has an unreachable address.

## 1.6.1

- Stamp new files with local time: `[[timestamp]]`, `[[createdAt]]`, and `[[date]]` were written in UTC while `[[time]]` was local, so in Korea a header ran nine hours behind and, between midnight and 09:00, dated the file to the previous day.

## 1.6.0

- Update from inside the app: Mild Editor checks the latest release when it starts, and one click downloads, verifies, installs, and restarts into the new version. Settings → updates has a manual check and the release notes.
- Run the development build as "Mild Editor Dev" with its own settings store and a dev badge, so it is never confused with an installed release.
- Show the version the running binary carries in the status bar and the updates page.
- Sign release artifacts and publish latest.json so installed copies can find and verify updates; macOS builds now produce the updater bundle alongside the dmg.

## 1.5.0

- Add a default language for imported problems, including Competitive Companion, and for new files created without an extension; the status-bar language menu edits it while no file is open.
- Rename files and folders in place in the Explorer: Return (macOS) or F2 turns the row into a text field with the name selected, and a bare name takes the default language's extension.
- Run whatever panel is showing with Cmd/Ctrl+Return — the test cases or the interactive runner — including from inside the editor.
- Keep the Explorer context menu on screen when it opens near the right or bottom edge.
- Add an interface scale from 50% to 200% in Settings → appearance and on Cmd/Ctrl+= / − / 0, with matching macOS View menu items.
- macOS: keep the title bar at its native height under interface zoom and centre the traffic lights in it.
- macOS: Explorer rows take focus on click, so Return, F2, Cmd+Backspace, and Reveal in Finder act on the clicked row.

## 1.4.0

- Add an interactive panel that runs the solution as a live process so you can play the interactor yourself, typing each response by hand.
- Stream program output as it is produced, including prompts printed without a trailing newline, and send EOF on demand.
- Remember the panel last used in each workspace in `.mild-editor.json`, defaulting to test cases.
- Reuse one compile step for both the test runner and interactive runs.
- Add the v1.3.0 Explorer commands to the native macOS menu bar: New Folder, Rename, Reveal in Finder, and Delete, with Return and Cmd+Backspace bound while an Explorer row has focus.
- Find toolchains on macOS that a GUI-launched app cannot see: `/opt/homebrew/bin`, `/usr/local/bin`, and `/opt/local/bin` are searched and `xcrun --find` is used as a fallback, so Homebrew, MacPorts, and Xcode installs of g++, Python, and clangd work without editing PATH.
- Let the Stop menu item end an interactive run as well as a test run.

## 1.3.0

- Discover existing C++ and Python source files recursively when a workspace is opened, while silently ignoring unsupported extensions.
- Add nested folders to Explorer with persistent expand/collapse state, recursive folder deletion, and working file/folder location actions.
- Add Explorer actions for creating files and folders in the selected directory, including context-menu support.
- Improve nested-file layout, path handling, active-file synchronization, and case-insensitive source extensions.
- Improve live Codeforces and AtCoder imports and correct sequential naming for newly created problems.

## 1.2.7

- Keep the Explorer highlight synchronized with the file currently shown in the editor, including tab switches and `Ctrl+W`.
- Add a themed scrollbar to Settings → Online Judge when its contents exceed the available height.
