import type { QuizQuestion } from "./quiz.ts";

// Original practice questions grounded in Lectures 1–73 of the local RHEL 9 Administration course transcripts.
export const courseQuizQuestions: QuizQuestion[] = [
    {
        id: "course-rhel-setup-case-docs",
        lessonId: "course-rhel-setup",
        scenario:
            "After installing RHEL, a trainee cannot open a file named Report.txt by typing report.txt and wants additional package documentation.",
        question: "Which statement accurately describes Linux filename behavior and installed package documentation?",
        options: [
            "Linux ignores case for filenames, and package docs live in /boot/doc.",
            "Linux is case-sensitive, and installed package documentation is stored under /usr/share/doc.",
            "Only user accounts are case-sensitive; filenames are normalized to lowercase.",
            "Package documentation is available only after editing /etc/default/grub.",
        ],
        correctIndex: 1,
        explanation:
            "RHEL filenames, commands and account names are case-sensitive (Report.txt and report.txt are distinct), and installed packages place supplementary documentation under /usr/share/doc.",
    },
    {
        id: "course-rhel-setup-su-env",
        lessonId: "course-rhel-setup",
        scenario:
            "You are signed in as a regular user and need to run administrative user-creation tools in a full root login environment.",
        question: "How does `su -` differ from plain `su`?",
        options: [
            "`su -` loads root's login shell and environment, whereas `su` keeps the caller's environment.",
            "`su -` creates a new user automatically without prompting for a password.",
            "`su -` switches only to graphical desktop sessions.",
            "`su -` disables the root account until the next reboot.",
        ],
        correctIndex: 0,
        explanation:
            "Running `su -` starts a login shell for root with root's environment and PATH, whereas bare `su` keeps the originating user's environment.",
    },
    {
        id: "course-rhel-setup-nonroot",
        lessonId: "course-rhel-setup",
        scenario:
            "You are completing Anaconda Setup Agent configuration for a new RHEL practice VM and want safe day-to-day administration.",
        question: "What account setup should you configure before finishing installation?",
        options: [
            "Use root for every desktop and shell task so permissions never block commands.",
            "Skip setting any passwords until after the third reboot.",
            "Create a dedicated regular user account (with admin rights when needed) and reserve root for explicit admin tasks.",
            "Delete the root entry from /etc/passwd immediately after first boot.",
        ],
        correctIndex: 2,
        explanation:
            "Routine work as root risks damaging system files or services; create a regular user account during installation (or Setup Agent) and elevate only for administrative tasks.",
    },
    {
        id: "course-gnome-desktop-rendering",
        lessonId: "course-gnome-desktop",
        scenario:
            "GNOME Shell animations feel sluggish inside a virtual machine and you suspect software rendering is active instead of GPU acceleration.",
        question: "Which command checks whether GNOME is using hardware rendering or the llvmpipe software renderer?",
        options: [
            "glxinfo | grep -i renderer",
            "timedatectl list-timezones",
            "fc-list : file",
            "subscription-manager facts --renderer",
        ],
        correctIndex: 0,
        explanation:
            "`glxinfo | grep -i renderer` prints the active OpenGL renderer string, revealing whether a GPU driver or the `llvmpipe` software renderer is handling GNOME Shell.",
    },
    {
        id: "course-gnome-desktop-modes",
        lessonId: "course-gnome-desktop",
        scenario:
            "A user prefers the traditional top Applications/Places bar and bottom window list with four default workspaces instead of the Activities Dash.",
        question: "Which GNOME desktop mode provides that layout, and where are GNOME notifications accessed in GNOME Shell?",
        options: [
            "GNOME Classic provides the traditional bars and window list; Super+M opens the GNOME Shell message tray.",
            "GVFS provides the taskbar; Ctrl+Alt+Backspace opens the message tray.",
            "Plymouth provides the bottom window list; Super+Q opens the message tray.",
            "dconf-editor replaces GNOME Shell; Alt+F2 opens the message tray.",
        ],
        correctIndex: 0,
        explanation:
            "GNOME Classic runs as GNOME Shell extensions adding Applications/Places menus, a bottom window list and four workspaces, while Super+M opens the message tray in GNOME Shell.",
    },
    {
        id: "course-time-clocks-utc-rtc",
        lessonId: "course-time-clocks",
        scenario:
            "`timedatectl` warns that the system is reading the hardware RTC in local time, which can cause DST and timezone problems.",
        question: "Which command switches the hardware clock back to the recommended UTC standard?",
        options: [
            "timedatectl set-local-rtc 0",
            "timedatectl set-local-rtc 1",
            "localectl set-keymap utc",
            "date --utc 0",
        ],
        correctIndex: 0,
        explanation:
            "`timedatectl set-local-rtc 0` (or `false`/`no`) configures the hardware RTC in UTC so the kernel handles timezone and daylight saving conversions cleanly.",
    },
    {
        id: "course-time-clocks-hwclock",
        lessonId: "course-time-clocks",
        scenario:
            "After manually correcting the kernel system clock on a disconnected server, you need to write that exact time into the motherboard Real-Time Clock and check where drift/UTC state is saved.",
        question: "Which command and state file match that operation?",
        options: [
            "`hwclock --hctosys` and `/etc/locale.conf`",
            "`hwclock --systohc` and `/etc/adjtime`",
            "`date --utc` and `/etc/rhsm/rhsm.conf`",
            "`timedatectl list-timezones` and `/etc/login.defs`",
        ],
        correctIndex: 1,
        explanation:
            "`hwclock --systohc` writes the current system clock to the hardware clock (`--hctosys` goes the opposite direction), and `hwclock` stores UTC/local and drift settings in `/etc/adjtime`.",
    },
    {
        id: "course-time-clocks-date-format",
        lessonId: "course-time-clocks",
        scenario:
            "A backup script needs `date` to output `YYYY-MM-DD HH:MM` in UTC without altering the host's configured timezone.",
        question: "Which command prints that exact formatted UTC timestamp?",
        options: [
            "date --utc '+%Y-%m-%d %H:%M'",
            "date set-time 'UTC'",
            "hwclock --localtime '+%Y-%m-%d'",
            "timedatectl set-ntp 0",
        ],
        correctIndex: 0,
        explanation:
            "`date --utc` formats output in UTC without modifying system settings, using `%Y` (4-digit year), `%m` (month), `%d` (day), `%H` (hour) and `%M` (minute).",
    },
    {
        id: "course-locale-keyboard-noconvert",
        lessonId: "course-locale-keyboard",
        scenario:
            "An administrator wants a German keyboard layout in the graphical X11 desktop while keeping the US keymap on text virtual consoles.",
        question: "Which `localectl` option prevents changing the X11 layout from overwriting the console keymap?",
        options: [
            "Pass `--no-convert` to `localectl set-x11-keymap`.",
            "Pass `--force` to `localectl status`.",
            "Delete `/etc/locale.conf` before logging out.",
            "Run `dconf update` instead of `localectl`.",
        ],
        correctIndex: 0,
        explanation:
            "By default `localectl` converts between console and X11 layouts; adding `--no-convert` to `set-x11-keymap` updates only the graphical layout while leaving the console keymap untouched.",
    },
    {
        id: "course-locale-keyboard-vars",
        lessonId: "course-locale-keyboard",
        scenario:
            "A host runs with `LANG=de_DE.UTF-8` in `/etc/locale.conf`, but administrators want diagnostic error messages on stderr printed in English.",
        question: "Which variable in `/etc/locale.conf` specifically controls the locale used for diagnostic messages?",
        options: ["LC_NUMERIC", "LC_COLLATE", "LC_MESSAGES", "LC_TIME"],
        correctIndex: 2,
        explanation:
            "`LC_MESSAGES` sets the locale for diagnostic messages written to stderr, whereas `LC_NUMERIC` controls number formatting, `LC_COLLATE` string sorting, and `LC_TIME` clock formatting.",
    },
    {
        id: "course-users-umask-usermod",
        lessonId: "course-users-umask",
        scenario:
            "User `courseuser` already belongs to supplementary group `wheel`, and you need to add them to `courseops` without losing `wheel`.",
        question: "Which command appends `courseops` while keeping existing supplementary groups?",
        options: [
            "usermod -G courseops courseuser",
            "usermod -g courseops courseuser",
            "usermod -aG courseops courseuser",
            "groupadd -r courseops",
        ],
        correctIndex: 2,
        explanation:
            "`usermod -aG` appends supplementary groups; `-G` without `-a` replaces all previous supplementary groups, and `-g` changes the user's primary group.",
    },
    {
        id: "course-users-umask-shadow-ids",
        lessonId: "course-users-umask",
        scenario:
            "You run `useradd newdev` without yet running `passwd newdev` and inspect `/etc/passwd`, `/etc/shadow` and `/etc/login.defs`.",
        question: "What do you observe immediately after `useradd` on a shadow-enabled RHEL system?",
        options: [
            "A UID >= 1000 in `/etc/passwd` with `x` in the password field, `!!` locking the account in `/etc/shadow`, and skeleton files copied from `/etc/skel`.",
            "The plaintext password stored in `/etc/passwd` with UID 500.",
            "No group entry is created until `groupadd` is run manually.",
            "The account can log in immediately with an empty password.",
        ],
        correctIndex: 0,
        explanation:
            "RHEL reserves UIDs/GIDs below 1000 for system accounts, stores `x` in `/etc/passwd`, locks new accounts with `!!` in root-only `/etc/shadow`, creates a User Private Group, and copies defaults from `/etc/skel`.",
    },
    {
        id: "course-users-umask-exec-rule",
        lessonId: "course-users-umask",
        scenario:
            "A developer sets `umask 0000` in a shell, creates a regular file with `touch testfile`, and creates a directory with `mkdir testdir`.",
        question: "Why does `testfile` receive mode `0666` instead of `0777` while `testdir` receives `0777`?",
        options: [
            "`umask` applies only to directories and ignores regular files.",
            "For security, regular files are created from base `0666` (never auto-executable), while directories start from `0777`.",
            "`touch` hardcodes mode `0644` regardless of `umask`.",
            "Setgid strips execute bits from all files under `/root/lab`.",
        ],
        correctIndex: 1,
        explanation:
            "`umask` clears requested permission bits. Regular files do not request execute bits by default (base `0666`), so even `umask 0000` leaves `0666` (`rw-rw-rw-`), whereas directories use base `0777`.",
    },
    {
        id: "course-grub-plymouth-mkconfig",
        lessonId: "course-grub-plymouth",
        scenario:
            "You updated `GRUB_DISTRIBUTOR` in `/etc/default/grub` and menu colors in `/etc/grub.d/40_custom`, then rebooted, but the old GRUB menu still appeared.",
        question: "Which required step was missed?",
        options: [
            "Running `grub2-mkconfig -o /boot/grub2/grub.cfg` to regenerate the compiled bootloader configuration.",
            "Running `dconf update` after editing `/etc/default/grub`.",
            "Running `fc-cache` to reload GRUB menu colors.",
            "Running `subscription-manager refresh`.",
        ],
        correctIndex: 0,
        explanation:
            "GRUB2 reads the generated `grub.cfg` at boot, so edits in `/etc/default/grub` or `/etc/grub.d/40_custom` take effect only after running `grub2-mkconfig`.",
    },
    {
        id: "course-grub-plymouth-font",
        lessonId: "course-grub-plymouth",
        scenario:
            "You want to display a JPEG background image on the GRUB2 boot screen using `GRUB_TERMINAL_OUTPUT=gfxterm`.",
        question: "Which prerequisite must be prepared before GRUB2 can render the graphical terminal and background?",
        options: [
            "Convert a `.ttf` or `.otf` font to GRUB2's `.pf2` format (`unicode.pf2`) using `grub2-mkfont`.",
            "Install `cockpit-dashboard` and open port 9090.",
            "Copy the JPEG into `/etc/skel`.",
            "Disable shadow passwords with `pwunconv`.",
        ],
        correctIndex: 0,
        explanation:
            "GRUB2's graphical `gfxterm` terminal requires a `.pf2` Unicode font generated via `grub2-mkfont -o /boot/grub2/fonts/unicode.pf2 <font>`.",
    },
    {
        id: "course-grub-plymouth-dracut",
        lessonId: "course-grub-plymouth",
        scenario:
            "You created a custom Plymouth theme under `/usr/share/plymouth/themes/custom/` and selected it with `plymouth-set-default-theme custom`, but the old splash screen still plays on boot.",
        question: "What must you run so early boot loads the new Plymouth theme?",
        options: [
            "Rebuild the initramfs image with `dracut -f` (or pass `-R` to `plymouth-set-default-theme`).",
            "Run `gsettings reset-recursively org.gnome.login-screen`.",
            "Restart `systemd-timedated.service`.",
            "Run `touch -r` on `/boot/grub2/grub.cfg`.",
        ],
        correctIndex: 0,
        explanation:
            "Plymouth runs from the initial RAM filesystem during early boot, so selecting a theme requires rebuilding initramfs with `dracut -f` before rebooting.",
    },
    {
        id: "course-gdm-dconf-profile-order",
        lessonId: "course-gdm-dconf",
        scenario:
            "You inspect `/etc/dconf/profile/user` and see `user-db:user` on line 1 followed by `system-db:local` and `system-db:site`.",
        question: "How does `dconf` interpret those lines?",
        options: [
            "The first line is the writable user database; remaining lines are read-only system databases layered underneath.",
            "Only the last line is read; earlier lines are ignored comments.",
            "All lines are writable simultaneously by unprivileged users.",
            "Changes in `/etc/dconf/db/local.d/` take effect immediately without running `dconf update`.",
        ],
        correctIndex: 0,
        explanation:
            "In a dconf profile, the first line specifies the writable database (`user-db:user`) and subsequent lines specify read-only system/file databases. Plain-text keyfile edits require `dconf update`.",
    },
    {
        id: "course-gdm-dconf-gdm-keys",
        lessonId: "course-gdm-dconf",
        scenario:
            "Security policy requires the GDM login screen to hide the clickable list of local users and display a legal notice banner.",
        question: "Which keys under `[org/gnome/login-screen]` in `/etc/dconf/db/gdm.d/` enforce both requirements after `dconf update`?",
        options: [
            "`disable-user-list=true`, `banner-message-enable=true`, and `banner-message-text='...'`",
            "`picture-uri='...'` and `picture-options='scaled'`",
            "`disable-command-line=true` and `disable-printing=true`",
            "`HandleLidSwitch=lock` and `AutomaticLoginEnable=true`",
        ],
        correctIndex: 0,
        explanation:
            "GDM reads `disable-user-list`, `banner-message-enable`, `banner-message-text` and `logo` from `[org/gnome/login-screen]` in its compiled `gdm` dconf database.",
    },
    {
        id: "course-gdm-dconf-locks-xml",
        lessonId: "course-gdm-dconf",
        scenario:
            "You configured a corporate default desktop wallpaper in `/etc/dconf/db/local.d/00-background`, but standard users can still change their wallpaper.",
        question: "What enforces the wallpaper so users cannot override it?",
        options: [
            "List the key paths (such as `/org/gnome/desktop/background/picture-uri`) in `/etc/dconf/db/local.d/locks/` and run `dconf update`.",
            "Move the image file into `/usr/share/gnome-background-properties/` as an XML file.",
            "Run `chmod 0777 /etc/dconf/db/local.d/00-background`.",
            "Set `GRUB_BACKGROUND` in `/etc/default/grub`.",
        ],
        correctIndex: 0,
        explanation:
            "Files in `local.d/` set overrideable defaults; listing the exact key paths inside `local.d/locks/` and running `dconf update` locks those keys against user changes.",
    },
    {
        id: "course-fonts-cache-paths",
        lessonId: "course-fonts",
        scenario:
            "You copied a new `.ttf` font family into `/usr/local/share/fonts/` for all users, but applications do not list it yet.",
        question: "Which commands refresh `fontconfig` and verify the newly discovered font file?",
        options: [
            "Run `fc-cache /usr/local/share/fonts` and verify with `fc-list : file`.",
            "Run `dconf update` and verify with `gsettings list-schemas`.",
            "Run `dracut -f` and verify with `plymouth-set-default-theme --list`.",
            "Run `localectl set-locale` and verify with `cat /etc/locale.conf`.",
        ],
        correctIndex: 0,
        explanation:
            "`fontconfig` indexes system (`/usr/share/fonts`, `/usr/local/share/fonts`) and user (`~/.local/share/fonts`) directories; `fc-cache` updates its cache and `fc-list : file` lists known font paths.",
    },
    {
        id: "course-fonts-aliases-ordering",
        lessonId: "course-fonts",
        scenario:
            "A bilingual workstation uses both English and Japanese, and English Latin characters are rendering awkwardly using glyphs from a Japanese font.",
        question: "Which `fontconfig` concept resolves this while letting apps request generic families like `sans-serif`?",
        options: [
            "Language ordering (English primary, Japanese secondary) paired with generic font aliases (`sans-serif`, `serif`, `monospace`).",
            "Disabling `cockpit.socket` and changing `umask` to `0077`.",
            "Setting `HandleLidSwitch=ignore` in `/etc/systemd/logind.conf`.",
            "Converting every system font with `grub2-mkfont`.",
        ],
        correctIndex: 0,
        explanation:
            "Multi-language ordering tells fontconfig to pick Latin fonts for English text and non-Latin fonts for Japanese glyphs, while generic aliases map `sans-serif`, `serif` and `monospace` cleanly.",
    },
    {
        id: "course-lockdown-sessions-logind",
        lessonId: "course-lockdown-sessions",
        scenario:
            "You edit `/etc/systemd/logind.conf` to set `HandleLidSwitch=lock` on a laptop workstation and prepare to apply it.",
        question: "What operational side effect must you plan for when running `systemctl restart systemd-logind.service`?",
        options: [
            "It forcibly interrupts currently active GNOME desktop sessions, risking unsaved user work.",
            "It erases `/etc/dconf/db/local` permanently.",
            "It unregisters the host from Red Hat Subscription Manager.",
            "It deletes all `.desktop` files from `/etc/xdg/autostart/`.",
        ],
        correctIndex: 0,
        explanation:
            "Restarting `systemd-logind.service` tears down running graphical sessions immediately, so apply `logind.conf` changes during a maintenance window or reboot rather than while users have unsaved work.",
    },
    {
        id: "course-lockdown-sessions-vt-lockdown",
        lessonId: "course-lockdown-sessions",
        scenario:
            "You set `disable-command-line=true` under `[org/gnome/desktop/lockdown]` for kiosk users, yet users can still reach a text login by pressing `Ctrl+Alt+F2`.",
        question: "Which additional Xorg setting disables switching to virtual terminals via `Ctrl+Alt+Fn`?",
        options: [
            "Add `Option \"DontVTSwitch\" \"yes\"` inside `Section \"ServerFlags\"` under `/etc/X11/xorg.conf.d/`.",
            "Set `whitelisted-providers=['all']` under `[org/gnome/online-accounts]`.",
            "Set `xkb-options=['compose:ralt']` under `[org/gnome/desktop/input-sources]`.",
            "Press `Ctrl+Alt+Shift+R` during login.",
        ],
        correctIndex: 0,
        explanation:
            "Locking down GNOME's `disable-command-line` blocks Alt+F2 and desktop terminal entry points, while `Option \"DontVTSwitch\" \"yes\"` in `/etc/X11/xorg.conf.d/` disables Xorg virtual-terminal switching.",
    },
    {
        id: "course-lockdown-sessions-uint32-autostart",
        lessonId: "course-lockdown-sessions",
        scenario:
            "`dconf update` rejects a new keyfile setting `idle-delay=180` under `[org/gnome/desktop/session]` and `lock-delay=180` under `[org/gnome/desktop/screensaver]`.",
        question: "Why did `dconf update` report an invalid value, and where do global login autostart `.desktop` files belong?",
        options: [
            "Both keys require explicit `uint32` typing (`uint32 180`), and global autostart files go in `/etc/xdg/autostart/`.",
            "Both keys require quoted strings (`'180s'`), and global autostart files go in `/etc/gdm/custom.conf`.",
            "Both keys must be negative integers, and global autostart files go in `/etc/skel/autostart/`.",
            "Idle timers are stored in `/etc/adjtime`, and autostart files go in `/usr/share/fonts/`.",
        ],
        correctIndex: 0,
        explanation:
            "GSettings schemas define `idle-delay` and `lock-delay` as unsigned 32-bit integers (`uint32 180`), and machine-wide login autostart `.desktop` entries live in `/etc/xdg/autostart/`.",
    },
    {
        id: "course-subscription-manager-clean-vs-unregister",
        lessonId: "course-subscription-manager",
        scenario:
            "A server's local `/etc/pki/consumer` identity files became corrupted, and you want to clear local RHSM state and re-attach to the existing server-side consumer record.",
        question: "Which workflow clears only local data and restores the original registration UUID?",
        options: [
            "Run `subscription-manager clean`, then `subscription-manager register --consumerid=<existing-UUID>`.",
            "Run `subscription-manager unregister`, which keeps the server record untouched.",
            "Run `subscription-manager refresh`, which deletes local certificates.",
            "Delete `/etc/rhsm/rhsm.conf` and reboot.",
        ],
        correctIndex: 0,
        explanation:
            "`subscription-manager clean` removes only local identity/entitlement data without removing the consumer on the server, allowing recovery via `register --consumerid=<UUID>`. `unregister` deletes the server entry and releases entitlements.",
    },
    {
        id: "course-subscription-manager-offline",
        lessonId: "course-subscription-manager",
        scenario:
            "An air-gapped RHEL host has no internet access, yet compliance policy requires tracking its subscription locally.",
        question: "How do you register and entitle that offline system?",
        options: [
            "Create the system entry in the Red Hat Customer Portal, attach entitlements, download the certificate ZIP, transfer it, and run `subscription-manager import --certificate=/path/to/cert.pem`.",
            "Run `subscription-manager register --auto-attach --force` without networking.",
            "Copy `/etc/shadow` from an online host into `/etc/rhsm/`.",
            "Enable `cockpit.socket` on port 9090.",
        ],
        correctIndex: 0,
        explanation:
            "Offline systems are created manually in the subscription portal so their `.pem` entitlement certificates can be exported, transferred via media, and imported with `subscription-manager import --certificate=...`.",
    },
    {
        id: "course-subscription-manager-config-refresh",
        lessonId: "course-subscription-manager",
        scenario:
            "You updated a host's entitlements on the Customer Portal and want the local machine to pull changes immediately rather than waiting for the default polling cycle.",
        question: "Which command forces an immediate sync, and which file does `subscription-manager config` update?",
        options: [
            "`subscription-manager refresh` syncs immediately (default interval ~4 hours), and `config` edits `/etc/rhsm/rhsm.conf`.",
            "`subscription-manager facts` syncs immediately, and `config` edits `/etc/login.defs`.",
            "`subscription-manager identity` syncs immediately, and `config` edits `/etc/default/grub`.",
            "`subscription-manager redeem` syncs immediately, and `config` edits `/etc/adjtime`.",
        ],
        correctIndex: 0,
        explanation:
            "`subscription-manager refresh` immediately pulls updated subscription data from the server, while `subscription-manager config` updates `section.parameter=value` entries in `/etc/rhsm/rhsm.conf`.",
    },
    {
        id: "course-kvm-virtwho-mapping",
        lessonId: "course-kvm-virtwho",
        scenario:
            "A KVM host has a physical subscription with inheritable virtual entitlements, yet its RHEL guests are consuming separate standalone subscriptions.",
        question: "Which components establish host-guest UUID mapping so guests inherit the hypervisor's virtual subscriptions?",
        options: [
            "Register the host with `--type=hypervisor`, install/run `virt-who` periodically, and register both host and guests to the same subscription service.",
            "Install `dconf-editor` on each guest and run `dconf update`.",
            "Run `subscription-manager clean` on the hypervisor every hour.",
            "Set `LC_MESSAGES=C` on every virtual guest.",
        ],
        correctIndex: 0,
        explanation:
            "`virt-who` discovers guest UUIDs on KVM/Hyper-V/ESXi and submits host-guest mappings; inheritance requires periodic `virt-who` reporting, matching subscription service, and an inheritable host subscription.",
    },
    {
        id: "course-kvm-virtwho-facts",
        lessonId: "course-kvm-virtwho",
        scenario:
            "You are auditing how the subscription service matches each virtual guest VM to its physical KVM hypervisor.",
        question: "Which identifier does `virt-who` extract and submit to link each guest to its hypervisor?",
        options: [
            "The guest's Universally Unique Identifier (UUID), reported as part of system facts.",
            "The guest's GNOME wallpaper filename.",
            "The guest's `/root/lab` inode count.",
            "The host's Cockpit TCP port number.",
        ],
        correctIndex: 0,
        explanation:
            "`virt-who` collects each guest VM's UUID from the hypervisor and reports it to the subscription service, which correlates it with the UUID reported in the guest's system facts.",
    },
    {
        id: "course-cockpit-socket-port",
        lessonId: "course-cockpit",
        scenario:
            "After installing `cockpit`, you want remote browser access without leaving a permanent web server process consuming RAM while idle.",
        question: "Which systemd unit and firewalld port configure Cockpit properly?",
        options: [
            "Enable/start `cockpit.socket` and allow TCP port `9090` (or the `cockpit` service) in `firewalld`.",
            "Enable `cockpit-idle.timer` and open TCP port `8080`.",
            "Start `virt-who` and open UDP port `53`.",
            "Enable `systemd-timedated.service` and open TCP port `22` only.",
        ],
        correctIndex: 0,
        explanation:
            "Cockpit uses systemd socket activation via `cockpit.socket` on TCP port `9090` so it uses zero CPU/memory until a browser connects, and `firewalld` must permit port `9090/tcp`.",
    },
    {
        id: "course-cockpit-secondary-host",
        lessonId: "course-cockpit",
        scenario:
            "From a primary Cockpit server, you try to add a secondary RHEL server in the interface, but connection fails.",
        question: "What must be running and installed on the secondary server for the primary Cockpit server to manage it?",
        options: [
            "Cockpit packages installed on the secondary host and an SSH server listening on port 22 (or the specified SSH port).",
            "A local GNOME desktop logged in as root on the secondary host.",
            "Port 9090 blocked by firewalld and SSH disabled.",
            "An offline `.pem` certificate copied into `/etc/skel`.",
        ],
        correctIndex: 0,
        explanation:
            "A primary Cockpit server connects to secondary machines over SSH (default port 22) using password or key authentication and invokes the Cockpit bridge packages installed on the secondary host.",
    },
    {
        id: "course-cockpit-modules-kdump",
        lessonId: "course-cockpit",
        scenario:
            "While exploring the Cockpit web console as root, you see Logs, Accounts, Diagnostic Reports and Kernel Dump (`Test Configuration`).",
        question: "Which statement about these Cockpit modules is accurate?",
        options: [
            "Logs mirrors `journalctl`, Accounts enforces password quality and expired-password changes, and Kdump's test actually crashes the kernel.",
            "Cockpit maintains its own separate user database independent of `/etc/passwd`.",
            "Clicking Kdump's Crash System button is a harmless dry run that never reboots the host.",
            "Changing the system hostname works for any unprivileged user without admin permissions.",
        ],
        correctIndex: 0,
        explanation:
            "Cockpit uses native OS credentials/permissions (root/admin needed for hostname changes), displays `journalctl` logs, enforces password quality in Accounts, and Kdump's crash test genuinely panics the kernel.",
    },
    {
        id: "course-ls-dir-pwd-logical-physical",
        lessonId: "course-ls-dir-pwd",
        scenario:
            "You `cd /root/lab/nav-link` where `nav-link` is a symbolic link pointing to `/root/lab/nav-demo`, then check `type -a pwd`.",
        question: "How do `pwd -L`, `pwd -P` and `/bin/pwd --version` behave?",
        options: [
            "`pwd -L` prints `/root/lab/nav-link`, `pwd -P` resolves `/root/lab/nav-demo`, and `--version` works on the `/bin/pwd` binary rather than the shell builtin.",
            "`pwd -L` and `pwd -P` always print identical symlink paths.",
            "Only the shell builtin supports `--version`; `/bin/pwd` rejects it.",
            "`pwd -P` creates a new symbolic link if one is missing.",
        ],
        correctIndex: 0,
        explanation:
            "`pwd -L` uses `$PWD` with symlinks intact, `pwd -P` prints the canonical physical path, and `type -a pwd` distinguishes the shell builtin from the GNU coreutils `/bin/pwd` binary (which supports `--version`).",
    },
    {
        id: "course-ls-dir-pwd-ls-flags",
        lessonId: "course-ls-dir-pwd",
        scenario:
            "You need a long directory listing ordered with the most recently modified file at the bottom, and another showing numeric UID/GID and inode numbers.",
        question: "Which `ls` options satisfy those two needs?",
        options: [
            "`ls -ltr` puts newest files last; `-n` prints numeric UID/GID and `-i` prints inode numbers.",
            "`ls -lS` puts newest files last; `-F` prints inode numbers.",
            "`ls -a` sorts by size; `-R` hides subdirectories.",
            "`ls -d` recursively lists every nested file.",
        ],
        correctIndex: 0,
        explanation:
            "`ls -ltr` reverses time order so the latest modified file appears at the bottom (`-lS` sorts largest first), `-i` displays inode numbers, and `-n` prints numeric UIDs/GIDs instead of names.",
    },
    {
        id: "course-ls-dir-pwd-dir-flags",
        lessonId: "course-ls-dir-pwd",
        scenario:
            "Using the `dir` command on `/etc`, you want only the `/etc` directory entry itself (not its contents) or subdirectories grouped ahead of regular files.",
        question: "Which `dir` options provide those two views?",
        options: [
            "`dir -d /etc` shows the directory entry itself; `dir --group-directories-first` lists subdirectories before regular files.",
            "`dir -1 /etc` hides all directories; `dir -m` deletes regular files.",
            "`dir -R /etc` shows only `/etc` itself without its contents.",
            "`dir -G` adds the owner's email address to each line.",
        ],
        correctIndex: 0,
        explanation:
            "`dir -d` displays directory entries instead of listing their contents, and `--group-directories-first` orders directories ahead of regular files (`-m` outputs comma-separated entries).",
    },
    {
        id: "course-touch-cd-cat-touch-flags",
        lessonId: "course-touch-cd-cat",
        scenario:
            "A script must update timestamps on `/root/lab/state.lock` only if it already exists, and separately mirror `ref.txt`'s timestamp onto `copy.txt`.",
        question: "Which `touch` options perform those two actions safely?",
        options: [
            "`touch -c /root/lab/state.lock` avoids creating missing files; `touch -r ref.txt copy.txt` copies timestamps from `ref.txt`.",
            "`touch -a` avoids creating missing files; `touch -m` copies timestamps from another file.",
            "`touch -t` prevents file creation; `touch -c` sets an explicit date string.",
            "`touch` never creates new files unless `--force` is passed.",
        ],
        correctIndex: 0,
        explanation:
            "`touch -c` (`--no-create`) skips creating non-existent files, `-r <ref>` copies access/modification times from a reference file, and `-t YYYYMMDDhhmm` sets an explicit timestamp.",
    },
    {
        id: "course-touch-cd-cat-pushd-spaces",
        lessonId: "course-touch-cd-cat",
        scenario:
            "You need to temporarily enter a directory named `space dir`, run commands, and immediately return to your previous directory.",
        question: "Which sequence handles the whitespace in the directory name and returns cleanly?",
        options: [
            "`pushd space\\ dir` followed later by `popd`.",
            "`cd space dir` followed by `cat -`.",
            "`touch space dir` followed by `pwd -L`.",
            "`dir space dir` followed by `ls -r`.",
        ],
        correctIndex: 0,
        explanation:
            "Escaping the space (`space\\ dir`, or quoting `'space dir'`) keeps it as one argument, and `pushd` saves the current location on the directory stack so `popd` returns directly to it.",
    },
    {
        id: "course-touch-cd-cat-cat-redirection",
        lessonId: "course-touch-cd-cat",
        scenario:
            "You want to append `part2.txt` onto an existing `combined.txt` without erasing existing content, then inspect hidden tabs and line endings.",
        question: "Which operators and `cat` flags do this correctly?",
        options: [
            "Use `cat part2.txt >> combined.txt` to append, then `cat -ET combined.txt` to display `$` at line endings and `^I` for tabs.",
            "Use `cat part2.txt > combined.txt` to append, then `cat -n` to display tabs as `^I`.",
            "Use `cat part2.txt < combined.txt` to append, then `cat -c` to mark line endings.",
            "Use `cat -r` to append safely without redirection.",
        ],
        correctIndex: 0,
        explanation:
            "`>>` appends stdout without truncating existing file content (`>` overwrites), `-E` marks end-of-line with `$`, `-T` shows tabs as `^I`, and `-n` adds line numbers.",
    },
    {
        id: "course-disk-find-df-du",
        lessonId: "course-disk-find",
        scenario:
            "You want filesystem types excluding `xfs` at the mount level, plus a single human-readable total for `/var/log` excluding `*.gz` archives.",
        question: "Which pair of `df` and `du` commands produces those exact reports?",
        options: [
            "`df -hT -x xfs` and `du -sh --exclude='*.gz' /var/log`",
            "`df -sh /var/log` and `du -i -x xfs`",
            "`df --exclude='*.gz'` and `du -T /var/log`",
            "`df -a` and `du -t xfs /var/log`",
        ],
        correctIndex: 0,
        explanation:
            "`df -hT -x xfs` shows human-readable filesystem sizes and types while excluding `xfs` (`-t` includes a type, `-i` shows inodes), whereas `du -sh --exclude='*.gz'` summarizes directory disk usage excluding matching files.",
    },
    {
        id: "course-disk-find-empty-iname",
        lessonId: "course-disk-find",
        scenario:
            "You need to locate all zero-byte regular files under `/tmp` and separately locate all `.txt` files regardless of capitalization (`Notes.TXT`, `guide.txt`).",
        question: "Which `find` predicates match those two searches?",
        options: [
            "`find /tmp -type f -empty` and `find . -type f -iname '*.txt'`",
            "`find /tmp -size 0m` and `find . -name *.txt`",
            "`find /tmp -perm 0000` and `find . -type d -name '*.txt'`",
            "`find /tmp -mtime 0` and `find . -user txt`",
        ],
        correctIndex: 0,
        explanation:
            "`-type f -empty` finds zero-byte regular files, and quoted `-iname '*.txt'` matches filenames case-insensitively without premature shell wildcard expansion.",
    },
    {
        id: "course-disk-find-time-size-exec",
        lessonId: "course-disk-find",
        scenario:
            "An administrator wants to find regular files between 5 KB and 50 KB modified in the last 60 minutes, or clean up verified matches with `-exec`.",
        question: "Which `find` expressions represent those time/size filters and safe `-exec` terminator?",
        options: [
            "`-mmin -60`, `-size +5k -size -50k`, and `-exec rm -f {} \\;`",
            "`-mtime 60`, `-size 5k..50k`, and `-exec rm -f []`",
            "`-amin +60`, `-size 50b`, and `-exec rm`",
            "`-cmin 0`, `-perm +5k`, and `-exec {}`",
        ],
        correctIndex: 0,
        explanation:
            "`find` uses `-mmin` for modification minutes (`-mtime` for days), `-size +5k -size -50k` for a size range (`k`/`M`/`G`), and `-exec <cmd> {} \\;` (always inspect matches before deleting).",
    },
    {
        id: "course-grep-mastery-word-boundary",
        lessonId: "course-grep-mastery",
        scenario:
            "Searching a log file with `grep -i is demo.txt` returns unwanted lines containing `this` and `history`.",
        question: "Which flag restricts `grep` to complete words matching `is` (ignoring case)?",
        options: [
            "grep -iw is demo.txt",
            "grep -iv is demo.txt",
            "grep -ic is demo.txt",
            "grep -il is demo.txt",
        ],
        correctIndex: 0,
        explanation:
            "`-w` matches only whole words bounded by non-word characters, so `grep -iw is` matches `is` and `IS` without matching substrings inside `this` or `history`.",
    },
    {
        id: "course-grep-mastery-context-invert",
        lessonId: "course-grep-mastery",
        scenario:
            "During log triage, you want 3 lines before and after each `FATAL` match, and in a second pass you want to exclude lines containing either `DEBUG` or `TRACE`.",
        question: "Which two `grep` commands accomplish both tasks?",
        options: [
            "`grep -C 3 FATAL app.log` and `grep -v -e DEBUG -e TRACE app.log`",
            "`grep -A 3 FATAL app.log` and `grep -o DEBUG TRACE app.log`",
            "`grep -B 3 FATAL app.log` and `grep -c -e DEBUG app.log`",
            "`grep -n 3 FATAL app.log` and `grep -l DEBUG TRACE app.log`",
        ],
        correctIndex: 0,
        explanation:
            "`-C 3` prints 3 context lines both before (`-B`) and after (`-A`) each match, while `grep -v -e pat1 -e pat2` inverts the match to exclude lines matching any specified pattern.",
    },
    {
        id: "course-grep-mastery-offset-files",
        lessonId: "course-grep-mastery",
        scenario:
            "You run `grep -ob three text.txt` and see `2:three` and `8:three`, and later need only the filenames across a folder that contain `three`.",
        question: "What does `grep -b` report, and which flag prints only matching filenames?",
        options: [
            "`-b` reports the 0-based byte offset from the start of the file (not the line column), and `-l` lists only matching filenames.",
            "`-b` reports the 1-based line number, and `-c` prints only matching filenames.",
            "`-b` counts blank lines, and `-o` prints only matching filenames.",
            "`-b` searches binary headers only, and `-n` hides filenames.",
        ],
        correctIndex: 0,
        explanation:
            "`-b` prints the 0-based byte offset within the whole file (while `-n` prints 1-based line numbers and `-o` prints only the matched substring), and `-l` outputs only filenames containing a match.",
    },
];
