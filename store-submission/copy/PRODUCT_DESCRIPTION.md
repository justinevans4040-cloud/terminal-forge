# Terminal Forge — Product Description (source of truth)

Terminal Forge is a bilingual English/Spanish learning app for **vibe coders** who want to understand how their products are really built, and for anyone entering tech.

Path: beginner → growing → confident. Plain language first. Industry jargon only later (Confident Symbol Index cards and advanced tracks).

It should cover:

- Windows Terminal
- PowerShell
- Command Prompt
- Linux terminals
- WSL
- Termux on Android
- Git and GitHub
- SSH and remote systems
- Networking tools
- Bash scripting
- PowerShell automation
- Python terminal automation
- System maintenance
- Security and recovery

The application should not simply present command lists. Every command should be taught through explanation, demonstration, guided practice, challenges, troubleshooting, and practical projects.

The default practice environment should be a safe simulated terminal. Commands should not modify the user’s real device unless a future advanced feature explicitly opens an external terminal and clearly explains what will happen.

## Core Learning Modes

### 0. Symbol Index (required)

First-class mode. Searchable bilingual catalog of marks (`$`, `~`, `|`, `>`, `*`, quotes, `-`/`--`, and more).

- Levels: Start here → Growing → Confident
- Start/Growing copy: everyday words only
- Confident cards may introduce what pros call the mark
- Linked from lessons (“Lost on a mark?”)

### 1. Guided Lesson Mode

This is the primary teaching mode.

Each lesson should contain:

- What the command or concept does
- Why it matters
- Where it works
- Windows, Linux, and Termux differences
- English and Spanish explanations
- Command syntax breakdown
- Safe example
- Expected output
- Common mistakes
- Practice exercise
- Short knowledge check

Example: `mkdir projects`

The lesson should explain:

- `mkdir` means “make directory”
- `projects` is the new folder name
- Where the folder will be created
- How to confirm it exists
- Windows, Linux, and Termux equivalents
- What happens if the folder already exists

### 2. Interactive Terminal Lab

A controlled terminal simulator where learners type commands and receive realistic output.

The lab should include:

- Command validation
- Simulated folders and files
- Simulated permissions
- Simulated package installation
- Simulated Git repositories
- Simulated SSH connections
- Command history
- Autocomplete suggestions
- Hints without immediately revealing the answer
- Error explanations
- Reset environment button
- English/Spanish output

The lab should recognize both correct commands and reasonable alternatives.

For example, these may all be acceptable depending on the lesson:

- `ls`
- `ls -la`
- `dir`
- `Get-ChildItem`

The application should explain the differences rather than marking every alternative as wrong.

### 3. Command Breakdown Mode

This mode visually separates every part of a command.

Example: `git commit -m "Add login page"`

Breakdown:

- `git` — program being used
- `commit` — action being requested
- `-m` — message option
- `"Add login page"` — commit message

This mode should also explain:

- Flags
- Options
- Arguments
- Paths
- Quotation marks
- Pipes
- Redirects
- Environment variables
- Wildcards
- Permission prefixes such as `sudo`

### 4. Challenge Mode

Learners receive a goal without being handed the exact command.

Examples:

- Create a folder named `terminal-project`
- Move three files into a backup folder
- Find every `.log` file
- Create a Git branch
- Check the computer’s IP address
- Connect to a simulated SSH server
- Stop a simulated frozen process

Challenge difficulty:

- Guided
- Assisted
- Independent
- Timed
- Expert

Every challenge should include:

- Objective
- Available tools
- Validation requirements
- Hint system
- Explanation after completion
- Alternative correct solutions
- Recovery instructions after failure

### 5. Troubleshooting Mode

This should be one of Terminal Forge’s strongest features.

The learner is shown an error and must diagnose it.

Examples:

- command not found
- permission denied
- file or directory not found
- access is denied
- repository not found
- connection refused
- port already in use
- authentication failed
- package not found
- not recognized as an internal or external command

Each troubleshooting lesson should teach:

- What the error means
- The most likely causes
- How to inspect the problem
- Safe corrective actions
- What not to do
- How to verify the fix
- How the error differs across Windows, Linux, and Termux

### 6. Project Mode

Projects should combine multiple skills into practical deliverables.

Projects should include:

- Goal
- Required commands
- Starting environment
- Milestones
- Testing checklist
- Recovery checkpoints
- Final verification
- Shareable completion record

Example projects:

- Build a personal file-organizing script
- Create and manage a Git repository
- Set up an SSH key
- Back up a project folder
- Create a system-information report
- Build a Termux development environment
- Create a PowerShell maintenance tool
- Deploy a static website through GitHub Pages
- Automate file renaming
- Monitor storage and memory usage

### 7. Scenario Mission Mode

Scenario missions should feel like practical assignments instead of school lessons.

#### Lost File Mission

A user accidentally moved an important file. The learner must:

- Inspect folders
- Search by filename
- Search by extension
- Review timestamps
- Move the file back
- Verify the result

#### Server Connection Mission

The learner must:

- Verify network access
- Check the destination address
- Test the SSH port
- Select the correct key
- Connect securely
- Transfer a file
- Close the connection properly

#### Broken Git Repository Mission

The learner must:

- Check Git status
- Identify modified files
- Review the current branch
- Restore a file
- Resolve a simulated conflict
- Commit the correction

### 8. Command Reference Mode

A searchable bilingual command library.

Each command entry should contain:

- Command name
- Purpose
- Supported platforms
- Syntax
- Common options
- Examples
- Expected output
- Related commands
- Safety level
- Common errors
- Copy button
- Practice button

Reference categories:

- Navigation
- Files
- Folders
- Search
- Text
- Permissions
- Processes
- Packages
- Networking
- Git
- SSH
- PowerShell
- Bash
- Termux
- Python
- System information

### 9. Assessment Mode

Assessments should test actual ability rather than memorization.

Assessment types:

- Multiple choice
- Command construction
- Output interpretation
- Error diagnosis
- Command ordering
- Practical terminal task
- Scenario completion
- Final project

Skill levels:

- Foundation
- Operator
- Builder
- Automator
- Terminal Forge Certified

The application should track competency separately for each subject instead of using only one overall score.

### 10. Recovery and Safety Mode

This mode teaches users how to recover from mistakes.

Topics should include:

- Stopping a running command
- Undoing a file move
- Recovering deleted Git files
- Leaving a stuck terminal program
- Restoring terminal settings
- Correcting PATH problems
- Fixing permission mistakes
- Recovering from a broken package installation
- Resetting a Termux environment
- Repairing a WSL distribution
- Safely reviewing destructive commands

Dangerous commands should be clearly marked and taught only in protected simulations.

## Extensive Curriculum

### Track 1: Terminal Foundations

Modules: What a terminal is; Terminal versus graphical interface; Shells and command interpreters; Opening Windows Terminal / PowerShell / Command Prompt / WSL / Termux; Understanding the prompt; Commands, options, and arguments; Entering and editing commands; Command history; Keyboard shortcuts; Tab completion; Clearing the screen; Getting help; Reading command output; Understanding exit codes; Stopping commands safely; Closing sessions correctly.

### Track 2: Navigation and Paths

Modules: Current working directory; Listing directory contents; Absolute / relative / parent / home / root paths; Windows drive letters; Linux mount points; Termux storage locations; Paths containing spaces; Hidden files and folders; Changing directories; Returning to the previous directory; Directory trees; Path autocomplete; Environment path variables; Common path errors.

Commands include: `pwd`, `cd`, `ls`, `dir`, `tree`, `Get-Location`, `Get-ChildItem`

### Track 3: Files and Folders

Modules: Creating folders / empty files; Copying / moving / renaming / deleting safely; Viewing file details; Extensions; Hidden files; Timestamps; Sizes; Wildcards; Batch operations; Archives / ZIP; Comparing files; Finding duplicates; Backup fundamentals.

Commands include: `mkdir`, `touch`, `copy`, `cp`, `move`, `mv`, `ren`, `rm`, `del`, `Remove-Item`, `Compress-Archive`, `tar`

### Track 4: Searching and Text Processing

Modules: Searching filenames / extensions / contents; Case sensitivity; Regex intro; Viewing text; head/tail; Counting; Sorting; Uniq; Replacing; Extracting columns; Filtering; Pipes; Redirection; Reports; Log processing.

Commands include: `find`, `grep`, `Select-String`, `Get-Content`, `head`, `tail`, `sort`, `uniq`, `wc`, `cut`, `sed`, `awk`, `findstr`

### Track 5: Permissions and Ownership

Modules: Why permissions exist; Users/groups; rwx; Linux notation / numeric; Changing permissions/ownership; Admin permissions; PowerShell execution policies; Windows ACL basics; Termux / Android storage; Understanding `sudo`; When not to use sudo; Troubleshooting; Repairing accidents.

Commands include: `chmod`, `chown`, `sudo`, `Get-Acl`, `Set-Acl`, `icacls`, `termux-setup-storage`

### Track 6: Package and Software Management

Modules: Package managers; Repositories; Refresh / search / install / update / remove; Installed software; Dependencies; Broken recovery; Termux pkg; apt; winget; PowerShell modules; pip; npm; Version checking; Untrusted packages; Cache cleaning; Verifying installs.

### Track 7: Windows Terminal and PowerShell

Modules: Profiles; Fundamentals; Verb-noun; Discovering commands; Help; Objects vs text; Pipelines; Select/filter/sort; CSV/JSON; Environment variables; File/process/service management; Scheduled tasks; Scripts; Error handling; Admin sessions; Profiles; Functions; Automation projects.

### Track 8: Linux Essentials

Modules: Filesystem structure; Users/groups; Bash; System/storage/memory info; Processes; Services; Logs; Packages; Permissions; Symlinks; Mounts; Env vars; Shell config; Cron; Archives; Troubleshooting.

### Track 9: Termux and Android Terminal

Modules: What Termux is; Safe install sources; Setup; Updates; Storage access; Directory structure; Installing Git/Python/OpenSSH/editors; Phone storage; File copy; Python scripts; Local web server; SSH from/to Android; GitHub auth; Termux API; Device info; Notifications; Battery/background limits; Backup/restore; Common failures.

### Track 10: Git and GitHub

Modules: Version control; Install; Identity; Create/clone; Working tree; Stage/commit/history/diff; Branches/merge/conflicts; Restore/undo; Remotes push/pull; GitHub auth/tokens/SSH; Forks/PRs/Issues/Releases; Pages; Safety; `.gitignore`; Mistake recovery.

### Track 11: Networking Fundamentals

Modules: IP; Local vs public; IPv4/IPv6; Hostnames; DNS; Ports; TCP/UDP; Connectivity; Config; Lookups; Traceroute; Open ports; Downloads; HTTP basics; Local servers; Firewalls; Troubleshooting; Secure protocols; Diagnostic reports.

Commands include: `ping`, `ipconfig`, `ifconfig`, `ip`, `nslookup`, `dig`, `tracert`, `traceroute`, `netstat`, `ss`, `curl`, `wget`, `Test-NetConnection`

### Track 12: SSH and Remote Access

Modules: What SSH does; Client/server; OpenSSH; Users/hosts; Password vs keys; Creating/protecting keys; Config/aliases; SCP/SFTP; Port forwarding; Agents; Fingerprints; Known hosts; Failures; Remote commands; Closing; Security practices.

### Track 13: Processes, Services, and System Monitoring

Modules: Processes/PIDs; Foreground/background; List/stop/force-stop; CPU/memory/storage; Open files; Listening ports; Windows/Linux services; Startup; Task Scheduler/Cron; Logs; Performance; Frozen apps.

### Track 14: Bash Scripting

Modules: Scripts; Shebang; Executable perms; Variables; Input; Substitution; Conditions; Loops; Functions; Args; Exit codes; Errors; File tests; Strings; Arrays; Files/logs; Env; Scheduling; Backup/organizer/report projects; Debugging.

### Track 15: PowerShell Automation

Modules: Scripts; Variables; Arrays/hashtables; Conditions/loops; Functions/parameters; Pipeline; Objects; Errors; Logging; CSV/JSON; REST; File/process/service automation; Scheduled scripts; Inventory/backup/report/support toolkit; Script security.

### Track 16: Python Through the Terminal

Complements Python Pal without becoming Python Pal.

Modules: Running Python; Versions; REPL; `.py` files; Args; Packages; Venvs; Files/folders; Renaming; CSV/JSON; HTTP; System info; Calling shell; Errors; Logging; Small utilities; Packaging a utility.

### Track 17: Security and Safe Terminal Use

Modules: Command risk; Trusted/untrusted; Review before run; Download/script risks; Admin privileges; Credentials/SSH keys; Secrets; Hashes; Verifying downloads; Secure sources; Dangerous deletion; Permission abuse; Malicious examples; Safe test environments; Backups; Social engineering; Incident-response basics.

### Track 18: Capstone Projects

- Configure a complete Windows Terminal workspace
- Configure a complete Termux development environment
- Build a GitHub-hosted website
- Create an automated backup system
- Build a system diagnostic report
- Create an SSH-connected device workflow
- Build a bilingual command reference
- Create a PowerShell support toolkit
- Create a Bash maintenance toolkit
- Build a Python file-management utility
- Diagnose and repair a simulated broken development environment
- Complete the Terminal Forge final operator mission

## Progress and Certification Structure

Each topic should track:

- Lessons viewed
- Commands practiced
- Challenges passed
- Troubleshooting scenarios completed
- Projects completed
- Assessment score
- Confidence rating
- Last practice date
- Skills needing review

Suggested achievement levels:

- Terminal Initiate
- Command Apprentice
- System Operator
- Automation Builder
- Terminal Forge Master

The application should require demonstrated command ability before awarding higher levels. Completing videos or reading text alone should not count as mastery.
