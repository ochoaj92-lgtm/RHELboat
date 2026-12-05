import type { Lesson } from "./curriculum.ts";

export const courseCategoryDefinitions = [
    {
        id: "course-setup",
        code: "11",
        title: "Course: Setup, Time & Locale",
        subtitle: "Virtual modules · RHEL setup, GNOME desktop, clocks and locale",
        description:
            "Guided virtual training modules built from Lectures 1–17 of your local RHEL 9 Administration transcripts.",
        icon: "compass",
    },
    {
        id: "course-desktop-policy",
        code: "12",
        title: "Course: Boot, Desktop & Sessions",
        subtitle: "Virtual modules · GRUB2, Plymouth, GDM, dconf lockdown and sessions",
        description:
            "Guided virtual training modules built from Lectures 26–47 covering bootloader branding, dconf profiles, fonts, lockdown and power policies.",
        icon: "layers",
    },
    {
        id: "course-ops-admin",
        code: "13",
        title: "Course: Subscriptions & Cockpit",
        subtitle: "Virtual modules · Subscription Manager, offline certs, KVM virt-who and Cockpit",
        description:
            "Guided virtual training modules built from Lectures 48–59 covering entitlement registration, hypervisor mapping and Cockpit administration.",
        icon: "shield",
    },
    {
        id: "course-cli-labs",
        code: "14",
        title: "Course: Core CLI & Accounts Labs",
        subtitle: "Virtual modules · Checked container labs from the RHEL 9 transcripts",
        description:
            "Hands-on checked container labs built from Lectures 18–25 and 60–73 covering users, groups, umask and essential Linux commands.",
        icon: "terminal",
    },
] as const;

export const courseLessons: Lesson[] = [
    {
        id: "course-rhel-setup",
        categoryId: "course-setup",
        title: "Install RHEL, initial setup and first user",
        topic: "RHEL overview, Setup Agent and initial accounts",
        duration: 35,
        explanation:
            "Virtual module adapted from Lectures 1–7. Walk through Red Hat Enterprise Linux fundamentals, Anaconda Setup Agent configuration, first-boot subscription registration, GNOME Initial Setup, terminal access, local documentation and non-root user creation.",
        objective:
            "Complete an installer walkthrough, verify case-sensitive account practices and create a regular user via both GUI and CLI.",
        environment: "vm",
        guidance: {
            lectures: "Lectures 1–7 · Introduction, Download, Install, GNOME Initial Setup, Shell & First User",
            summary:
                "The opening transcripts introduce Red Hat Enterprise Linux (originating from Red Hat Linux and RPM packaging), obtaining an ISO from developers.redhat.com, configuring localization, software selection, network, kdump and accounts in the installer, and avoiding daily work as root.",
            keyPoints: [
                "Select Server with GUI and add-ons such as Development Tools in Software Selection, verify the auto-detected installation source, and configure network/hostname before starting.",
                "Disable kdump only when reclaiming lab VM memory; always create a regular administrator user instead of running daily tasks as root.",
                "Linux filenames and account names are case-sensitive (`root` differs from `ROOT`); package documentation lives in `/usr/share/doc`, and `man` / `info` explain installed commands (press `q` to quit).",
                "Use `su -` to open a full root login shell (vs `su` keeping the caller environment), then create accounts with `useradd <name>` and assign passwords with `passwd <name>`.",
            ],
            releaseNote:
                "Transcript recordings mention legacy Red Hat Linux history and older GNOME setup labels; on RHEL 9/10, prefer `sudo` with a wheel administrator account and inspect current Anaconda screens.",
        },
        references: [
            {
                workbookId: "course9",
                section: "Lectures 1–7 · Introduction, RHEL installation, GNOME initial setup, shell terms and user creation",
                pages: [1, 7],
            },
        ],
        requirements: [
            "Use your disposable RHEL virtual machine with a verified DVD ISO.",
            "Keep personal Red Hat portal credentials strictly inside your browser or guest VM.",
        ],
        steps: [
            {
                id: "review-install-plan",
                title: "Verify installer media and software profile",
                instruction:
                    "In your RHEL VM installer (Setup Agent / Anaconda), set timezone and keyboard under Localization, choose Server with GUI (plus optional Development Tools) under Software Selection, confirm auto-detected Installation Source, and configure DHCP networking and hostname.",
                help: {
                    feature: "Anaconda Installation Summary",
                    why: "Validating localization, media source, network and package groups before installation prevents missing tools and timezone drift.",
                },
            },
            {
                id: "create-nonroot-account",
                title: "Create root and standard administrator accounts",
                instruction:
                    "Set the root password and create a dedicated non-root user with administrator privileges during installation or in Settings → Users after first boot. Never perform routine desktop or shell work directly as root.",
                help: {
                    feature: "Least-privilege user accounts",
                    why: "Using a standard account limits accidental damage to system files while reserving root for explicit administration.",
                },
            },
            {
                id: "verify-shell-docs-useradd",
                title: "Open terminal, inspect docs and test useradd",
                instruction:
                    "Open Terminal, inspect `/usr/share/doc` and `man su` / `info su`, then switch to a root shell (`su -`) and verify creating a test account with `useradd` and setting its password with `passwd`.",
                command: "ls /usr/share/doc | head -n 10 && man -f su",
                help: {
                    feature: "man, info, su - and useradd",
                    why: "Local manuals document the exact utilities installed on the host, while `su -` loads root's login environment before creating users.",
                },
            },
        ],
        success:
            "Self-review: you completed initial setup, confirmed local documentation paths and created a non-root user account.",
    },
    {
        id: "course-gnome-desktop",
        categoryId: "course-setup",
        title: "Navigate GNOME 3, GNOME Classic and rendering modes",
        topic: "GNOME desktop architecture, mode switching and accessibility",
        duration: 25,
        explanation:
            "Virtual module adapted from Lectures 8–10. Understand GNOME 3 building blocks (GNOME Shell, GNOME Classic, GSettings, GVFS, GTK+), switch between Classic and Shell sessions, verify OpenGL hardware acceleration vs llvmpipe software rendering, and explore Universal Access.",
        objective:
            "Inspect active GNOME rendering capabilities, compare GNOME Classic with GNOME Shell, and locate accessibility controls.",
        environment: "vm",
        guidance: {
            lectures: "Lectures 8–10 · GNOME 3 Desktop, GNOME Shell, Switching Modes & Accessibility",
            summary:
                "These transcripts break down the GNOME 3 stack—GNOME Shell, GNOME Classic extensions (Applications/Places top bar, bottom window list, four workspaces, ungrouped Super+Tab), GSettings, GVFS and GTK+—and show how to inspect rendering and accessibility.",
            keyPoints: [
                "GNOME Shell provides the Activities overview, left-side Dash, right-side workspace list, top system menu, and `Super+M` message tray.",
                "Switch between GNOME Classic and GNOME Shell from the login screen gear menu, or live on X11 via `gnome-shell --mode=classic -r` / `gnome-shell --mode=user -r`.",
                "Run `glxinfo | grep -i renderer` to check whether the desktop uses hardware acceleration or `llvmpipe` software rendering (common inside VMs).",
                "Universal Access (person-in-circle icon on the top bar and login screen) and GNOME Help document screen reader (`Orca`) and visual/motor accessibility options.",
            ],
            releaseNote:
                "Lectures 8–10 were recorded on RHEL 7 (where GNOME Classic on X11 was default). On RHEL 9/10 Wayland sessions, switch session types from the GDM login gear menu because `gnome-shell -r` applies only to X11.",
        },
        references: [
            {
                workbookId: "course9",
                section: "Lectures 8–10 · GNOME 3 components, GNOME Shell vs Classic, glxinfo and accessibility",
                pages: [8, 10],
            },
        ],
        requirements: ["Use a RHEL VM installed with Server with GUI or Workstation."],
        steps: [
            {
                id: "compare-gnome-modes",
                title: "Compare GNOME Classic and GNOME Shell",
                instruction:
                    "Inspect the active session's top bar, Activities overview, Dash and workspace switcher. Log out to the GDM login screen and note the session selector gear offering GNOME and GNOME Classic.",
                help: {
                    feature: "GNOME Classic vs GNOME Shell",
                    why: "Knowing both session layouts lets you administer desktop workstations whether users run Classic extensions or standard GNOME Shell.",
                },
            },
            {
                id: "inspect-rendering-driver",
                title: "Verify hardware acceleration or software rendering",
                instruction:
                    "Open a terminal in your graphical VM and check the OpenGL renderer string with `glxinfo` to see whether direct GPU acceleration or `llvmpipe` software rendering is active.",
                command: "glxinfo | grep -iE 'direct rendering|opengl renderer'",
                help: {
                    feature: "glxinfo and llvmpipe detection",
                    why: "Confirming software vs hardware rendering explains graphics performance and OpenGL compatibility in virtual machines.",
                },
            },
            {
                id: "inspect-accessibility",
                title: "Inspect Universal Access and GNOME Help",
                instruction:
                    "Open GNOME Settings → Accessibility (or the Universal Access icon on the login screen) and open GNOME Help → Universal Access to review screen reader (Orca) and contrast/zoom options.",
                help: {
                    feature: "Universal Access and Orca",
                    why: "Built-in assistive features allow administrators to support users with visual, hearing or motor needs without extra software.",
                },
            },
        ],
        success:
            "Self-review: you compared GNOME session modes, checked the OpenGL renderer and verified Universal Access settings.",
    },
    {
        id: "course-time-clocks",
        categoryId: "course-setup",
        title: "Configure system clock, timezone, NTP and RTC",
        topic: "timedatectl, date formatting and hwclock synchronization",
        duration: 30,
        explanation:
            "Virtual module adapted from Lectures 11–14. Distinguish the hardware Real-Time Clock (RTC) from the kernel software clock, manage timezones and NTP with `timedatectl`, format timestamps with `date`, and synchronize RTC/system clocks with `hwclock`.",
        objective:
            "Inspect and configure timezone, UTC RTC behavior, NTP synchronization, custom date formats and hardware-clock sync.",
        environment: "vm",
        guidance: {
            lectures: "Lectures 11–14 · Date & Time GUI, timedatectl, date & hwclock",
            summary:
                "These transcripts explain the two clocks in Linux—the motherboard RTC (runs while powered off) and the kernel software clock (kept in UTC and converted to local time)—and walk through GUI Settings, `timedatectl`, `date` and `hwclock`.",
            keyPoints: [
                "`timedatectl` (from `systemd-timedated.service`) shows local time, UTC, RTC time, timezone and NTP sync; `timedatectl set-time 'YYYY-MM-DD HH:MM:SS'` updates both system and hardware clocks.",
                "List valid case-sensitive zones with `timedatectl list-timezones`, apply with `timedatectl set-timezone <Area/City>`, and toggle NTP (`chronyd`) via `timedatectl set-ntp true|false`.",
                "Keep the hardware clock in UTC (`timedatectl set-local-rtc 0`) to prevent DST and timezone drift warnings; only use local RTC when dual-booting an OS that requires local RTC.",
                "`date --utc` prints UTC, `date '+%Y-%m-%d %H:%M:%S %Z'` formats custom output for scripts, and `hwclock` stores drift/UTC mode in `/etc/adjtime` with `--systohc` (system → RTC) and `--hctosys` (RTC → system).",
            ],
            releaseNote:
                "On RHEL 9/10, `chronyd` is the standard NTP service (older `ntpd` mentioned alongside `chrony` in Lecture 13 is removed).",
        },
        references: [
            {
                workbookId: "course9",
                section: "Lectures 11–14 · Date and time GUI, timedatectl, date formats and hwclock",
                pages: [11, 14],
            },
        ],
        requirements: ["Use a disposable RHEL VM with root or sudo privileges."],
        steps: [
            {
                id: "inspect-timedatectl",
                title: "Inspect clocks, timezone and NTP state",
                instruction:
                    "Run `timedatectl` without options to check local time, universal time, RTC time, timezone and NTP synchronization. List matching timezones with `timedatectl list-timezones`.",
                command: "timedatectl && timedatectl list-timezones | grep -i america | head -n 10",
                help: {
                    feature: "timedatectl status and list-timezones",
                    why: "Reading current clock and RTC state first reveals whether RTC is kept in UTC and whether NTP is already managing the clock.",
                },
            },
            {
                id: "practice-date-formats",
                title: "Format UTC and local timestamps with date",
                instruction:
                    "Compare `date` (local time), `date --utc`, and custom format specifiers (`%Y`, `%m`, `%d`, `%H`, `%M`, `%S`, `%Z`, `%F`, `%T`) often used in scripts and log filenames.",
                command: "date && date --utc && date '+%Y-%m-%d %H:%M:%S %Z'",
                help: {
                    feature: "date format sequences",
                    why: "Explicit format strings produce unambiguous, sortable timestamps across scripts regardless of user locale.",
                },
            },
            {
                id: "verify-rtc-sync",
                title: "Inspect RTC policy, /etc/adjtime and hwclock",
                instruction:
                    "As root in the guest VM, inspect `hwclock --show` and `/etc/adjtime` (if present). Confirm UTC mode with `timedatectl set-local-rtc 0` and verify `timedatectl set-ntp true` keeps the clock synchronized.",
                command: "sudo hwclock --show && timedatectl status",
                help: {
                    feature: "hwclock and /etc/adjtime",
                    why: "Understanding `--systohc`, `--hctosys` and UTC mode in `/etc/adjtime` avoids clock skew across reboots and daylight saving transitions.",
                },
            },
        ],
        success:
            "Self-review: you verified timezone, UTC RTC configuration, custom `date` formatting and `hwclock` / NTP synchronization.",
    },
    {
        id: "course-locale-keyboard",
        categoryId: "course-setup",
        title: "Manage system locale and console/X11 keymaps",
        topic: "/etc/locale.conf, localectl and keyboard layouts",
        duration: 25,
        explanation:
            "Virtual module adapted from Lectures 15–17. Configure system-wide locale variables in `/etc/locale.conf`, query and set locales and keyboard layouts with `localectl`, and keep console and graphical keymaps independent using `--no-convert`.",
        objective:
            "Inspect `/etc/locale.conf` and `localectl status`, filter available locales/keymaps, and practice independent console vs X11 keymap configuration.",
        environment: "vm",
        guidance: {
            lectures: "Lectures 15–17 · Basic System Locale, Terminal Locale & Keyboard Layouts",
            summary:
                "These transcripts contrast GUI Region & Language / Keyboard shortcut configuration with CLI management via `/etc/locale.conf` and `localectl`, explaining every `LC_*` variable and how `--no-convert` decouples X11 and console layouts.",
            keyPoints: [
                "System-wide locale defaults live in `/etc/locale.conf` (inherited unless overridden by a user/program): `LANG`, `LC_COLLATE` (sorting), `LC_CTYPE` (character classification), `LC_NUMERIC` (decimal separator), `LC_TIME` (12/24h format), and `LC_MESSAGES` (diagnostic output language).",
                "Inspect settings with `localectl status`; list choices via `localectl list-locales | grep en_` and `localectl list-keymaps | grep us`.",
                "Change defaults as root using `localectl set-locale LANG=en_GB.UTF-8` and `localectl set-keymap <map>` (note: GUI changes require logging out and back in).",
                "Pass `--no-convert` to `localectl set-x11-keymap --no-convert <layout> [model] [variant] [options]` when you want different layouts in the graphical desktop vs text console.",
            ],
        },
        references: [
            {
                workbookId: "course9",
                section: "Lectures 15–17 · Region & Language GUI, /etc/locale.conf, localectl and keymaps",
                pages: [15, 17],
            },
        ],
        requirements: ["Use a disposable RHEL VM with root or sudo privileges."],
        steps: [
            {
                id: "inspect-locale-conf",
                title: "Inspect /etc/locale.conf and localectl status",
                instruction:
                    "Display `/etc/locale.conf` and run `localectl status` to see the active `LANG`, virtual console `VC Keymap`, and graphical `X11 Layout`.",
                command: "cat /etc/locale.conf && localectl status",
                help: {
                    feature: "/etc/locale.conf and localectl status",
                    why: "Seeing all three fields together makes it clear whether console and graphical layouts currently match.",
                },
            },
            {
                id: "filter-locales-keymaps",
                title: "Filter installed locales and keymaps",
                instruction:
                    "Pipe `localectl list-locales` and `localectl list-keymaps` through `grep` to find exact UTF-8 locale and layout identifiers before modifying system defaults.",
                command: "localectl list-locales | grep -i '^en_' && localectl list-keymaps | grep -i '^us' | head -n 10",
                help: {
                    feature: "localectl list-locales and list-keymaps",
                    why: "Using exact identifiers from the installed database prevents invalid locale or keymap errors.",
                },
            },
            {
                id: "test-independent-keymap",
                title: "Practice set-locale and --no-convert X11 keymap",
                instruction:
                    "As root in the guest VM, test `localectl set-locale` and `localectl set-x11-keymap --no-convert` to verify that X11 layout changes without altering the console keymap, then restore your preferred defaults.",
                command: "localectl status",
                help: {
                    feature: "localectl set-x11-keymap --no-convert",
                    why: "Adding `--no-convert` keeps your text-console keymap untouched when setting an alternate graphical desktop layout.",
                },
            },
        ],
        success:
            "Self-review: you inspected `/etc/locale.conf`, listed locales/keymaps, and verified how `localectl --no-convert` separates console and graphical layouts.",
    },
    {
        id: "course-grub-plymouth",
        categoryId: "course-desktop-policy",
        title: "Customize GRUB2 bootloader and Plymouth boot theme",
        topic: "GRUB2 configuration, fonts/colors and Plymouth themes",
        duration: 35,
        explanation:
            "Virtual module adapted from Lectures 26–29. Customize GRUB2 distribution titles, menu colors, Unicode `.pf2` fonts and splash backgrounds, then inspect and create a custom Plymouth graphical boot theme and rebuild initramfs with `dracut`.",
        objective:
            "Trace safe GRUB2 customization (`grub2-mkfont`, `grub2-mkconfig`) and custom Plymouth theme creation (`plymouth-set-default-theme`, `dracut -f`).",
        environment: "vm",
        guidance: {
            lectures: "Lectures 26–29 · GRUB2 Branding, Colors, Background Image & Custom Plymouth Theme",
            summary:
                "These transcripts demonstrate customizing the boot experience from GRUB2 (`/etc/default/grub`, `/etc/grub.d/40_custom`, `grub2-mkfont`, `grub2-mkconfig`) through Plymouth (`/usr/share/plymouth/themes/`, `.plymouth` descriptors, `two-step` plugin, and `dracut -f`).",
            keyPoints: [
                "Edit `GRUB_DISTRIBUTOR`, `GRUB_TERMINAL_OUTPUT=gfxterm`, and `GRUB_BACKGROUND=/path/to/image.jpg` (PNG/JPG/TGA) in `/etc/default/grub`, keeping syntax free of spaces around `=`.",
                "Set GRUB colors (`set color_normal`, `set color_highlight`, `set menu_color_normal`, `set menu_color_highlight`) below the header comment in `/etc/grub.d/40_custom`, and convert a `.ttf`/`.otf` font via `grub2-mkfont -o /boot/grub2/fonts/unicode.pf2 <font>`.",
                "Regenerate GRUB configuration after every edit with `grub2-mkconfig -o /boot/grub2/grub.cfg` (on RHEL 9 BIOS and UEFI unified config).",
                "Plymouth uses KMS/DRM and stores themes in `/usr/share/plymouth/themes/<name>/<name>.plymouth` (`Name`, `Description`, `ModuleName`). List with `plymouth-set-default-theme --list`, apply with `plymouth-set-default-theme <name>`, and rebuild initramfs with `dracut -f` (or pass `-R`).",
            ],
            releaseNote:
                "Lecture 28 uses `yum search plymouth-theme` (RHEL 7); on RHEL 9/10 use `dnf search plymouth-theme` and note that `/boot/grub2/grub.cfg` is the unified target on both BIOS and UEFI systems.",
        },
        references: [
            {
                workbookId: "course9",
                section: "Lectures 26–29 · GRUB2 title, colors, unicode.pf2 background and Plymouth themes",
                pages: [26, 29],
            },
        ],
        requirements: [
            "Use a disposable RHEL VM and take a VM snapshot before modifying bootloader or initramfs settings.",
        ],
        steps: [
            {
                id: "inspect-grub-files",
                title: "Inspect /etc/default/grub and /etc/grub.d/40_custom",
                instruction:
                    "Review `/etc/default/grub` (`GRUB_DISTRIBUTOR`, `GRUB_TERMINAL_OUTPUT`) and `/etc/grub.d/40_custom` (leaving its top `exec tail` lines intact). Note where `grub2-mkfont` places `unicode.pf2` when enabling a graphical background.",
                command: "cat /etc/default/grub && cat /etc/grub.d/40_custom",
                help: {
                    feature: "/etc/default/grub and 40_custom",
                    why: "Never edit generated `grub.cfg` directly; changes in `/etc/default/grub` and `/etc/grub.d/40_custom` survive `grub2-mkconfig`.",
                },
            },
            {
                id: "regenerate-grub-config",
                title: "Validate and regenerate GRUB2 configuration",
                instruction:
                    "After verifying there are no syntax or whitespace mistakes around `=` assignments, regenerate `/boot/grub2/grub.cfg` as root with `grub2-mkconfig -o /boot/grub2/grub.cfg` and inspect the updated entries.",
                command: "sudo grub2-mkconfig -o /boot/grub2/grub.cfg",
                help: {
                    feature: "grub2-mkconfig",
                    why: "GRUB2 reads the compiled `grub.cfg` at boot, so source edits have no effect until regenerated.",
                },
            },
            {
                id: "inspect-create-plymouth",
                title: "List Plymouth themes and inspect a .plymouth file",
                instruction:
                    "List installed themes via `plymouth-set-default-theme --list` and inspect a `.plymouth` definition under `/usr/share/plymouth/themes/`. To create a custom theme, copy an existing theme folder (such as `charge` using `ModuleName=two-step`), update `Name`, `Description`, `ImageDir`, rename the `.plymouth` file to match the folder, set it as default, and rebuild initramfs with `dracut -f`.",
                command: "plymouth-set-default-theme --list && ls /usr/share/plymouth/themes/",
                help: {
                    feature: "plymouth-set-default-theme and dracut -f",
                    why: "Early boot runs from the initramfs image, so a new Plymouth theme will not appear until initramfs is rebuilt.",
                },
            },
        ],
        success:
            "Self-review: you inspected GRUB2 source files, verified `grub2-mkconfig` regeneration and traced Plymouth theme creation with `dracut -f`.",
    },
    {
        id: "course-gdm-dconf",
        categoryId: "course-desktop-policy",
        title: "Configure GDM login screen, dconf databases and wallpapers",
        topic: "gsettings, dconf profiles/locks, GDM greeter and backgrounds",
        duration: 40,
        explanation:
            "Virtual module adapted from Lectures 30–36. Use `gsettings` and `dconf` profiles/databases/locks to configure system-wide GDM login logos, banners, multi-layout keyboards, disabled user lists, locked default backgrounds, XML wallpaper definitions and the lock-screen shield.",
        objective:
            "Structure `/etc/dconf/profile/*`, `/etc/dconf/db/*.d/`, `locks/` and XML wallpaper descriptors, then compile them with `dconf update`.",
        environment: "vm",
        guidance: {
            lectures: "Lectures 30–36 · GDM Login Screen, dconf-editor, Profiles, Greeter Logo/Banner & Wallpapers",
            summary:
                "These transcripts explain the `gsettings` frontend and `dconf` key-value backend, how profiles order writable user vs read-only system databases, how `locks/` prevents user overrides, and how GDM, default wallpapers, XML extra backgrounds and screen shields are configured.",
            keyPoints: [
                "Run `dconf-editor` and `gsettings` as a normal user to browse per-user keys; as root, define machine-wide defaults in `/etc/dconf/db/local.d/` (user profile) or `/etc/dconf/db/gdm.d/` (GDM profile) and lock keys in sibling `locks/` directories.",
                "In `/etc/dconf/profile/user` or `/etc/dconf/profile/gdm`, line 1 (`user-db:user`) is the writable database and subsequent lines (`system-db:local`, `system-db:gdm`, `file-db:/usr/share/gdm/greeter-dconf-defaults`) are read-only layers.",
                "GDM keys under `[org/gnome/login-screen]`: `logo` (scaled proportionally to 48 px height), `banner-message-enable=true`, `banner-message-text='...'`, and `disable-user-list=true`. Always run `dconf update` as root after editing.",
                "Inspect XKB layout codes in `/usr/share/X11/xkb/rules/base.lst` and set comma-separated layouts via `localectl set-x11-keymap`. Add extra wallpapers with XML files in `/usr/share/gnome-background-properties/` and set the lock-screen shield under `[org/gnome/desktop/screensaver]` (`picture-uri`).",
            ],
            releaseNote:
                "Lecture 31 installs `dconf-editor` with `yum`; on RHEL 9/10 use `dnf install dconf-editor` and check current GNOME/GDM schema names with `gsettings list-keys org.gnome.login-screen`.",
        },
        references: [
            {
                workbookId: "course9",
                section: "Lectures 30–36 · GDM greeter, dconf profiles/databases/locks, wallpapers and screen shield",
                pages: [30, 36],
            },
        ],
        requirements: ["Use a disposable RHEL VM with GNOME/GDM installed."],
        steps: [
            {
                id: "inspect-dconf-profiles",
                title: "Inspect /etc/dconf/profile and gsettings schemas",
                instruction:
                    "Check existing profiles in `/etc/dconf/profile/` and inspect `org.gnome.login-screen` and `org.gnome.desktop.background` keys with `gsettings`.",
                command: "ls -la /etc/dconf/profile /etc/dconf/db && gsettings list-keys org.gnome.desktop.background",
                help: {
                    feature: "dconf profiles and gsettings list-keys",
                    why: "Verifying exact schema paths and key names prevents silent syntax errors when compiling `dconf` keyfiles.",
                },
            },
            {
                id: "configure-gdm-greeter",
                title: "Configure GDM banner, logo or user-list policy",
                instruction:
                    "Ensure `/etc/dconf/profile/gdm` references `system-db:gdm`, create a keyfile in `/etc/dconf/db/gdm.d/` under `[org/gnome/login-screen]` setting `banner-message-enable=true` and `banner-message-text='Authorized lab access'`, and compile with `sudo dconf update`.",
                command: "sudo dconf update",
                help: {
                    feature: "dconf update and /etc/dconf/db/gdm.d/",
                    why: "GDM reads the compiled binary dconf database; edits to plain-text keyfiles do not take effect until `dconf update` runs.",
                },
            },
            {
                id: "lock-background-and-xml",
                title: "Lock desktop background keys and inspect XML wallpapers",
                instruction:
                    "Review `/etc/dconf/db/local.d/` and its `locks/` subdirectory for locking keys such as `/org/gnome/desktop/background/picture-uri` and `picture-options`, and inspect `/usr/share/gnome-background-properties/` to see how extra XML wallpapers are declared.",
                command: "ls -la /usr/share/gnome-background-properties/ /etc/dconf/db/local.d/ 2>/dev/null || true",
                help: {
                    feature: "dconf locks/ and gnome-background-properties XML",
                    why: "Keyfiles set defaults users can change; matching paths in `locks/` enforce mandatory machine-wide policy after `dconf update` and re-login.",
                },
            },
        ],
        success:
            "Self-review: you verified dconf profile layering, compiled a GDM/local keyfile with `dconf update`, and reviewed lock files and wallpaper XML descriptors.",
    },
    {
        id: "course-fonts",
        categoryId: "course-desktop-policy",
        title: "Install and configure fonts with fontconfig",
        topic: "fontconfig directories, fc-list, fc-cache and font aliases",
        duration: 20,
        explanation:
            "Virtual module adapted from Lectures 37–38. Query installed fonts with `fc-list`, install system-wide or per-user fonts and rebuild font caches with `fc-cache`, and understand font substitution, generic aliases, multi-language ordering and rendering properties.",
        objective:
            "Locate font directories via `fontconfig`, rebuild caches after installing fonts, and verify alias resolution.",
        environment: "vm",
        guidance: {
            lectures: "Lectures 37–38 · Configuring Fonts in Linux & Font Management Tools",
            summary:
                "These transcripts cover RHEL's `fontconfig` architecture (`/etc/fonts/fonts.conf`), installing extra fonts globally or per user, refreshing caches with `fc-cache`, and tuning substitutions, generic aliases (`sans-serif`, `serif`, `monospace`), multi-language ordering and hinting.",
            keyPoints: [
                "`/etc/fonts/fonts.conf` lists default font search directories; run `fc-list : file` to see every font path known to `fontconfig`.",
                "Install fonts system-wide in `/usr/share/fonts/` or `/usr/local/share/fonts/`, or for a single user in `~/.local/share/fonts/`, then run `fc-cache <dir>` so applications detect them (running apps may need restart).",
                "Font substitution maps unavailable requested fonts to an available fallback; generic aliases (`sans-serif`, `serif`, `monospace`) let applications use user/system preferred families cleanly.",
                "Multi-language ordering keeps Latin characters rendered by Latin fonts while non-Latin scripts use appropriate script fonts; rendering properties control subpixel layout (RGB), hinting and embedded bitmaps.",
            ],
            releaseNote:
                "Lecture 38 demonstrates `fonts-tweak-tool` (RHEL 7); on RHEL 9/10, inspect and test font substitutions and aliases directly with `fc-match`, `fc-list`, and user XML configs in `~/.config/fontconfig/fonts.conf`.",
        },
        references: [
            {
                workbookId: "course9",
                section: "Lectures 37–38 · fontconfig, fc-list, fc-cache, font substitution, aliases and language ordering",
                pages: [37, 38],
            },
        ],
        requirements: ["Use a disposable RHEL VM with `fontconfig` installed."],
        steps: [
            {
                id: "list-installed-fonts",
                title: "Inspect fontconfig paths and installed fonts",
                instruction:
                    "Run `fc-list : file` and inspect `/etc/fonts/fonts.conf` to see where `fontconfig` discovers system and user fonts.",
                command: "fc-list : file | head -n 15",
                help: {
                    feature: "fc-list : file",
                    why: "Checking fontconfig's active paths confirms the exact system and user directories scanned for new font files.",
                },
            },
            {
                id: "verify-font-aliases",
                title: "Resolve generic aliases and font substitutions",
                instruction:
                    "Use `fc-match` to inspect which concrete font resolves for `sans-serif`, `serif`, `monospace`, or a missing font name.",
                command: "fc-match sans-serif && fc-match serif && fc-match monospace",
                help: {
                    feature: "fc-match alias resolution",
                    why: "Verifying alias resolution proves how fontconfig maps generic names and missing font requests to installed families.",
                },
            },
            {
                id: "refresh-user-font-cache",
                title: "Prepare per-user font directory and refresh cache",
                instruction:
                    "Ensure `~/.local/share/fonts` exists for per-user fonts (or `/usr/local/share/fonts` for system-wide fonts) and refresh the index with `fc-cache -fv`.",
                command: "mkdir -p ~/.local/share/fonts && fc-cache -v ~/.local/share/fonts",
                help: {
                    feature: "fc-cache",
                    why: "Applications rely on fontconfig's binary cache to discover newly added font files quickly.",
                },
            },
        ],
        success:
            "Self-review: you listed installed font paths, verified generic alias resolution and refreshed the fontconfig cache.",
    },
    {
        id: "course-lockdown-sessions",
        categoryId: "course-desktop-policy",
        title: "Lock down desktop features, power policy and sessions",
        topic: "GNOME lockdown, XKB shortcuts, logind lid switch and session timers",
        duration: 45,
        explanation:
            "Virtual module adapted from Lectures 39–47. Configure GNOME Online Accounts allowlists, XKB shortcuts (`Ctrl+Alt+Backspace`, Compose key), desktop lockdown (`disable-command-line`, printing, save-to-disk, logout, user switching, `DontVTSwitch`), `systemd-logind` lid behavior, power buttons, global `/etc/xdg/autostart/` entries, GDM auto-login, idle lock/logout timers and screencasts.",
        objective:
            "Apply and lock down GNOME/X11/logind desktop policies safely while understanding logout/restart side effects.",
        environment: "vm",
        guidance: {
            lectures: "Lectures 39–47 · Desktop Features, Lockdown, Virtual Terminals, Power & Session Management",
            summary:
                "These nine transcripts walk systematically through enterprise workstation hardening and session automation using `dconf` keyfiles + `locks/`, `/etc/X11/xorg.conf.d/`, `/etc/systemd/logind.conf`, `/etc/xdg/autostart/` and `/etc/gdm/custom.conf`.",
            keyPoints: [
                "GNOME Online Accounts (`[org/gnome/online-accounts]`): set `whitelisted-providers=['google', ...]` for selective access, `[]` to disable all, or `['all']` to allow all.",
                "Input shortcuts (`[org/gnome/desktop/input-sources]` `xkb-options`): `['terminate:ctrl_alt_bksp']` enables killing X; `['compose:ralt']` assigns Right Alt as Compose key (see `man xkeyboard-config`).",
                "Lockdown (`[org/gnome/desktop/lockdown]`): `disable-command-line`, `disable-printing`, `disable-save-to-disk`, `disable-log-out`, and `disable-user-switching` (note: printing/save lockdown applies only to supporting apps; command-line lockdown removes UI entry points rather than OS shell permissions). Disable VT switching (`Ctrl+Alt+Fn`) on Xorg via `Option \"DontVTSwitch\" \"yes\"` in `/etc/X11/xorg.conf.d/`.",
                "Prevent laptop suspend on lid close via `HandleLidSwitch=lock|ignore|poweroff` in `/etc/systemd/logind.conf` (warning: restarting `systemd-logind.service` terminates active desktop sessions!). Configure power buttons & idle AC/battery actions under `[org/gnome/settings-daemon/plugins/power]`, global autostart `.desktop` entries in `/etc/xdg/autostart/`, auto-login in `/etc/gdm/custom.conf`, idle/lock timers with `uint32` values (`idle-delay=uint32 180`, `lock-delay=uint32 180`), and built-in screencasts with `Ctrl+Alt+Shift+R`.",
            ],
            releaseNote:
                "Take care in a lab VM: locking `disable-command-line` or `disable-log-out` locks you out of UI tools until reverted; keep a separate SSH or console recovery path and revert test lockdown files afterward.",
        },
        references: [
            {
                workbookId: "course9",
                section: "Lectures 39–47 · Online accounts, XKB shortcuts, lockdown, logind lid/power, autostart and idle lock",
                pages: [39, 47],
            },
        ],
        requirements: [
            "Use a disposable RHEL VM with a snapshot or SSH fallback before testing desktop lockdown or restarting `systemd-logind`.",
        ],
        steps: [
            {
                id: "inspect-lockdown-and-input-keys",
                title: "Inspect lockdown, online-accounts and input-sources keys",
                instruction:
                    "Query `gsettings` for `org.gnome.desktop.lockdown`, `org.gnome.desktop.input-sources` and `org.gnome.desktop.session` to verify exact key names and types (such as `uint32` for `idle-delay`).",
                command: "gsettings list-keys org.gnome.desktop.lockdown && gsettings range org.gnome.desktop.session idle-delay",
                help: {
                    feature: "gsettings list-keys and range",
                    why: "dconf rejects mistyped keyfile values (such as omitting `uint32` on `idle-delay` or `lock-delay`), so checking key types avoids failed `dconf update` runs.",
                },
            },
            {
                id: "review-logind-and-autostart",
                title: "Inspect logind.conf, GDM custom.conf and /etc/xdg/autostart",
                instruction:
                    "Inspect `HandleLidSwitch` in `/etc/systemd/logind.conf`, `[daemon]` settings in `/etc/gdm/custom.conf`, and existing `.desktop` launchers in `/etc/xdg/autostart/`.",
                command: "grep -i lid /etc/systemd/logind.conf && ls /etc/xdg/autostart/ | head -n 10",
                help: {
                    feature: "/etc/systemd/logind.conf and /etc/xdg/autostart",
                    why: "Power lid handling is managed by `systemd-logind`, while system-wide login launchers live in `/etc/xdg/autostart/*.desktop`.",
                },
            },
            {
                id: "configure-idle-lock-policy",
                title: "Configure and verify a non-destructive idle screen-lock keyfile",
                instruction:
                    "Create a keyfile in `/etc/dconf/db/local.d/` setting `[org/gnome/desktop/session] idle-delay=uint32 180` and `[org/gnome/desktop/screensaver] lock-enabled=true` + `lock-delay=uint32 180`, add matching paths to `locks/`, and compile with `sudo dconf update`.",
                command: "sudo dconf update",
                help: {
                    feature: "uint32 idle-delay and dconf locks",
                    why: "Enforcing an idle screen-lock policy exercises the full dconf keyfile + lock + `dconf update` workflow without locking yourself out of the terminal.",
                },
            },
        ],
        success:
            "Self-review: you verified lockdown schemas, inspected `logind.conf` and `/etc/xdg/autostart/`, and applied a valid `uint32` idle-lock dconf policy.",
    },
    {
        id: "course-subscription-manager",
        categoryId: "course-ops-admin",
        title: "Register, inspect and recover RHEL subscriptions",
        topic: "Red Hat Subscription Manager CLI, GUI, offline certs and consumer IDs",
        duration: 35,
        explanation:
            "Virtual module adapted from Lectures 48–52 and 54–55. Master `subscription-manager` operational, configuration and informational subcommands, online GUI/CLI registration, on-premise Subscription Asset Manager RPM setup, offline certificate import, `clean` vs `unregister`, and restoring a lost registration with `--consumerid`.",
        objective:
            "Distinguish `subscription-manager` subcommands, inspect `/etc/rhsm/rhsm.conf`, and trace online, offline and recovery registration flows.",
        environment: "vm",
        guidance: {
            lectures: "Lectures 48–52 & 54–55 · Subscription Manager UI/CLI, Commands, Offline Certs & Recovery",
            summary:
                "These transcripts explain how Red Hat Subscription Manager tracks installed products, attached entitlements, repositories and identity certificates via both `subscription-manager-gui` and the `subscription-manager` CLI.",
            keyPoints: [
                "Action commands: `register`, `unregister`, `attach`, `remove`, `redeem`, `import`, `list`; configuration commands: `config` (edits `/etc/rhsm/rhsm.conf`), `service-level`, `release`, `refresh` (forces immediate sync instead of the default 4-hour interval), and `clean`.",
                "Informational commands: `version`, `identity` (shows system UUID), `facts` (hardware/CPU/release), `orgs`, `repos`, and `environments`.",
                "`clean` deletes local subscription/identity data WITHOUT removing the server-side consumer record (consumed entitlements remain allocated), whereas `unregister` removes the machine and releases its subscriptions on the service.",
                "Register offline systems by creating the host entry in the Customer Portal, attaching entitlements, downloading the `.zip` certificate archive, and running `subscription-manager import --certificate=/path/to/cert.pem`. Restore corrupted local state against an existing server record using `subscription-manager register --consumerid=<existing-UUID>`.",
            ],
            releaseNote:
                "Note: Lecture 55 in the source archive accidentally duplicates Lecture 7's audio summary; Lectures 48–54 provide the complete Subscription Manager reference. On RHEL 9/10 Simple Content Access (SCA), `--auto-attach` is often no longer needed once registered, and `rpm -ivh <url.rpm>` configures on-premise Satellite/SAM certificates.",
        },
        references: [
            {
                workbookId: "course9",
                section: "Lectures 48–52 · Subscription Manager GUI/CLI commands, SAM RPM and offline import",
                pages: [48, 52],
            },
            {
                workbookId: "course9",
                section: "Lectures 54–55 · Unregistering, reregistering with --consumerid and recap",
                pages: [54, 55],
            },
        ],
        requirements: [
            "Use a disposable RHEL VM; enter any real Red Hat account credentials only inside your guest VM, never in shared scripts.",
        ],
        steps: [
            {
                id: "inspect-rhsm-status",
                title: "Inspect Subscription Manager version, facts and rhsm.conf",
                instruction:
                    "As root in your RHEL VM, inspect `subscription-manager version`, `subscription-manager facts`, `subscription-manager identity` and `/etc/rhsm/rhsm.conf` to see the configured server hostname (default `subscription.rhsm.redhat.com` / Customer Portal).",
                command: "sudo subscription-manager version && sudo subscription-manager facts | head -n 15",
                help: {
                    feature: "subscription-manager version, facts and /etc/rhsm/rhsm.conf",
                    why: "Reading local facts and RHSM configuration shows which subscription server and hardware attributes are reported before registering.",
                },
            },
            {
                id: "inspect-repos-and-status",
                title: "Compare register, refresh, clean and unregister",
                instruction:
                    "Review `subscription-manager register --help`, `subscription-manager list --installed`, and `subscription-manager repos --list-enabled`. Confirm you understand why `clean` preserves the server-side consumer record (allowing `--consumerid` recovery) while `unregister` removes it.",
                command: "sudo subscription-manager status || true",
                help: {
                    feature: "clean vs unregister and --consumerid",
                    why: "Using `clean` followed by `register --consumerid=<UUID>` repairs corrupted local certificates without losing the original server inventory entry.",
                },
            },
            {
                id: "trace-offline-and-rpm-flows",
                title: "Review offline certificate import and alternate-server RPM",
                instruction:
                    "Review `subscription-manager import --help` to see how air-gapped hosts consume exported `.pem` entitlement certificates without internet access, and note how on-premise servers distribute a config/CA RPM installed with `rpm -ivh`.",
                command: "subscription-manager import --help",
                help: {
                    feature: "Offline .pem certificate import",
                    why: "Disconnected environments still track compliance by generating the system record on the portal and importing the downloaded `.pem` certificate locally.",
                },
            },
        ],
        success:
            "Self-review: you inspected RHSM facts/configuration and traced online, offline `.pem` import, `clean` vs `unregister`, and `--consumerid` recovery.",
    },
    {
        id: "course-kvm-virtwho",
        categoryId: "course-ops-admin",
        title: "Map KVM hypervisor hosts and guests with virt-who",
        topic: "Virtual host-guest subscription mapping and virt-who",
        duration: 25,
        explanation:
            "Virtual module adapted from Lecture 53. Understand how `virt-who` discovers guest UUIDs on hypervisors (KVM, Hyper-V, VMware ESXi) and reports host-guest mappings so virtual guests can inherit host-level subscriptions.",
        objective:
            "Trace the three prerequisites for host-guest subscription inheritance, hypervisor registration (`--type=hypervisor`), and `virt-who` service verification.",
        environment: "vm",
        guidance: {
            lectures: "Lecture 53 · Setting Up KVM Hypervisor Host-Guest Subscription Mapping",
            summary:
                "Lecture 53 covers offline `.pem` import completion and then explains host-guest subscription mapping using `virt-who`: registering the hypervisor as `--type=hypervisor`, installing `virt-who`, and periodically reporting guest UUIDs to the subscription service.",
            keyPoints: [
                "`virt-who` detects virtual guests across KVM/RHEV, Hyper-V and VMware ESXi and submits each guest's UUID (part of system facts) mapped to its hypervisor.",
                "Three conditions must hold for host-guest inheritance: (1) `virt-who` runs periodically to discover new guests, (2) hypervisor and guest are registered to the same subscription service, and (3) the hypervisor has an attached subscription providing virtual/inheritable entitlements.",
                "Register a KVM host with `subscription-manager register --type=hypervisor ...`, install `virt-who`, and enable/start the `virt-who` service.",
            ],
            releaseNote:
                "Lecture 53 runs `yum install virt-who` and `service virt-who start`; on RHEL 9/10 use `dnf install virt-who` and `systemctl enable --now virt-who`.",
        },
        references: [
            {
                workbookId: "course9",
                section: "Lecture 53 · Offline cert import, host-guest UUID mapping, --type=hypervisor and virt-who",
                pages: [53, 53],
            },
        ],
        requirements: ["Use a disposable RHEL VM (nested KVM optional for testing `virt-who` package inspection)."],
        steps: [
            {
                id: "review-host-guest-reqs",
                title: "Verify the three host-guest mapping requirements",
                instruction:
                    "Review your hypervisor plan: confirm the hypervisor and guests target the same subscription service, the hypervisor carries an inheritable virtual subscription, and `virt-who` will poll guest UUIDs periodically.",
                help: {
                    feature: "Host-guest UUID mapping",
                    why: "Without periodic UUID mapping from `virt-who`, the subscription service cannot know which guests belong to an entitled physical host.",
                },
            },
            {
                id: "inspect-hypervisor-register-flag",
                title: "Inspect hypervisor registration syntax",
                instruction:
                    "Inspect `subscription-manager register --help` for the `--type` option (`--type=hypervisor`) and verify how system UUID facts appear under `subscription-manager facts | grep -i uuid`.",
                command: "subscription-manager register --help | grep -i -C 2 type",
                help: {
                    feature: "subscription-manager register --type=hypervisor",
                    why: "Registering a host as type `hypervisor` tells the subscription service that guest UUIDs may be mapped to it.",
                },
            },
            {
                id: "check-virt-who-service",
                title: "Inspect virt-who package and systemd service",
                instruction:
                    "Check package availability with `dnf info virt-who` (or `rpm -q virt-who`) and review how `systemctl enable --now virt-who` replaces the legacy `service virt-who start` shown in the lecture.",
                command: "dnf info virt-who 2>/dev/null || rpm -q virt-who || true",
                help: {
                    feature: "virt-who daemon",
                    why: "Keeping `virt-who` enabled via systemd ensures newly launched VM guests are automatically reported to the subscription service.",
                },
            },
        ],
        success:
            "Self-review: you verified the three host-guest inheritance rules, `--type=hypervisor` registration and `virt-who` service management.",
    },
    {
        id: "course-cockpit",
        categoryId: "course-ops-admin",
        title: "Deploy and administer servers with Cockpit web console",
        topic: "Cockpit socket activation, firewalld port 9090 and multi-host dashboard",
        duration: 35,
        explanation:
            "Virtual module adapted from Lectures 56–59. Install and enable Cockpit's on-demand `cockpit.socket`, open port `9090/tcp` in `firewalld`, explore real-time System, Logs, Networking, Accounts, Services, Diagnostic Reports, Kdump, SELinux, Subscriptions and Terminal panels, and review secondary-host SSH requirements.",
        objective:
            "Install and activate Cockpit on TCP port 9090, verify socket-activated zero-idle behavior, and inspect all administrative modules.",
        environment: "vm",
        guidance: {
            lectures: "Lectures 56–59 · Introduction to Cockpit, Primary Server Setup, Interface & Secondary Hosts",
            summary:
                "These transcripts introduce Cockpit as a zero-lock-in, socket-activated web interface using existing system permissions/credentials (no duplicate policy store), walk through package install + port 9090 firewall + `cockpit.socket`, and tour every left-sidebar module.",
            keyPoints: [
                "Cockpit consumes no CPU/RAM when idle because `cockpit.socket` starts it on demand, honors normal OS user/root permissions (or Kerberos SSO), and reflects live state without locking out CLI tools.",
                "Setup steps: install `cockpit`, allow TCP port `9090` (`firewall-cmd --add-service=cockpit --permanent` or `--add-port=9090/tcp --permanent` + `--reload`), enable/start `cockpit.socket`, and browse to `https://<host>:9090`.",
                "Key panels: Dashboard (CPU/RAM/disk/network graphs), System (pretty hostname—requires root/admin), Logs (`journalctl` viewer), Networking, Accounts (enforces password quality and supports expired-password changes at login), Services (systemd units/targets/sockets/timers/paths), Diagnostic Reports (`.tar.xz` sosreport), Kdump (warning: Crash System actually crashes the kernel!), SELinux, Subscriptions and in-browser Terminal.",
                "Adding a secondary server from the primary Cockpit host requires Cockpit packages on the secondary host plus an SSH server listening on port 22 (or the specified port).",
            ],
            releaseNote:
                "Lecture 57 enables `rhel-7-server-extras-rpms` and installs `cockpit-dashboard` with `yum`; on RHEL 9/10, `cockpit` is in BaseOS/AppStream (`dnf install cockpit`), and host switching is built directly into the main Cockpit header (no separate `cockpit-dashboard` package).",
        },
        references: [
            {
                workbookId: "course9",
                section: "Lectures 56–59 · Cockpit overview, primary server port 9090 setup, modules and secondary hosts",
                pages: [56, 59],
            },
        ],
        requirements: [
            "Use a disposable RHEL VM with `firewalld` and a browser (or `curl -k https://127.0.0.1:9090`) to verify the web console.",
        ],
        steps: [
            {
                id: "install-enable-cockpit",
                title: "Install Cockpit and enable cockpit.socket",
                instruction:
                    "In your RHEL VM, install `cockpit` (`sudo dnf install -y cockpit`) and enable socket activation with `sudo systemctl enable --now cockpit.socket`, then verify its listening socket.",
                command: "sudo systemctl enable --now cockpit.socket && systemctl status cockpit.socket --no-pager",
                help: {
                    feature: "cockpit.socket activation",
                    why: "Enabling the socket instead of a permanent daemon lets systemd launch Cockpit only when someone connects to port 9090.",
                },
            },
            {
                id: "open-cockpit-firewall",
                title: "Allow port 9090/tcp in firewalld",
                instruction:
                    "Open Cockpit in both runtime and permanent firewalld rules (`sudo firewall-cmd --add-port=9090/tcp --permanent && sudo firewall-cmd --reload`, or `--add-service=cockpit`) and verify with `firewall-cmd --list-all`.",
                command: "sudo firewall-cmd --add-service=cockpit --permanent && sudo firewall-cmd --reload && sudo firewall-cmd --list-all",
                help: {
                    feature: "firewalld port 9090/tcp",
                    why: "Adding both permanent and active rules allows remote browsers to reach Cockpit and persists across reboots.",
                },
            },
            {
                id: "explore-cockpit-modules",
                title: "Connect on port 9090 and inspect core modules",
                instruction:
                    "Open `https://localhost:9090` in the guest browser (or verify TLS response via `curl -kI https://127.0.0.1:9090`). Inspect Logs, Networking, Accounts, Services, SELinux and Terminal; do not trigger Kdump's Crash System button unless intentionally testing crash dumps.",
                command: "curl -kI https://127.0.0.1:9090 | head -n 5",
                help: {
                    feature: "Cockpit web modules and secondary SSH",
                    why: "Confirming live access on 9090 verifies socket activation, firewall rules and system-credential authentication end to end.",
                },
            },
        ],
        success:
            "Self-review: you enabled `cockpit.socket`, opened port 9090 in `firewalld`, and verified the Cockpit interface and its secondary-host SSH requirements.",
    },
    {
        id: "course-users-umask",
        categoryId: "course-cli-labs",
        title: "Create group directories and enforce umask policies",
        topic: "UID/GID ranges, UPG, setgid directories, umask and .bashrc",
        duration: 25,
        explanation:
            "Checked container lab adapted from Lectures 18–25. Practice RHEL user/group management (`groupadd`, `useradd`, `usermod -aG`), inspect `/etc/passwd`, `/etc/shadow`, `/etc/group`, `/etc/gshadow` and `/etc/skel`, build a setgid `2775` collaboration directory, and verify octal/symbolic `umask` behavior and `.bashrc` / `/etc/login.defs` defaults.",
        objective:
            "Create group `courseops` and user `courseuser`, configure `/root/lab/course-share` with mode `2775` and group `courseops`, save `umask 0027` in `/root/lab/course-bashrc`, create `masked.txt` under `umask 0027`, and record `umask -S`.",
        environment: "container",
        checkId: "course-users-umask",
        guidance: {
            lectures: "Lectures 18–25 · Users, Groups, Account Files, Group Directories, umask & .bashrc",
            summary:
                "These transcripts explain RHEL's User Private Group (UPG) scheme, UID/GID `<1000` system reservations (`UID_MIN`/`GID_MIN` in `/etc/login.defs`, with `5000+` recommended for custom ranges), `/etc/passwd` + `/etc/shadow` (`!!` locked) + `/etc/skel`, `usermod -g` vs `-G` vs `-aG`, setgid `2775` group directories, and octal vs symbolic `umask`.",
            keyPoints: [
                "`useradd` adds entries to `/etc/passwd`, `/etc/shadow` (`!!` until `passwd` runs), `/etc/group`, `/etc/gshadow` and copies defaults from `/etc/skel` into `/home/<user>`.",
                "`usermod -g` changes the primary group, `usermod -G` replaces all supplementary groups, and `usermod -aG` appends without removing existing supplementary groups.",
                "A directory with `chown root:<group>` and `chmod 2775` (setgid) ensures newly created files inherit the directory's owning group.",
                "`umask` subtracts bits from creation defaults (`0666` for regular files—never auto-executable even with `umask 0000`—and `0777` for directories). `umask -S` prints allowed bits symbolically; user defaults live in `~/.bashrc` (`/etc/bashrc` system-wide) and home-directory creation masks in `/etc/login.defs`.",
            ],
            releaseNote:
                "Note: Lecture 24 in the source folder contains a duplicated copy of Lecture 17's `localectl` audio transcript; Lectures 23 and 25 cover `umask` and `.bashrc` / `/etc/login.defs` completely.",
        },
        references: [
            {
                workbookId: "course9",
                section: "Lectures 18–25 · Users/groups, /etc/passwd & shadow, setgid directories, umask and .bashrc",
                pages: [18, 25],
            },
        ],
        requirements: ["Runs in the isolated UBI 10 container lab."],
        steps: [
            {
                id: "create-group-user",
                title: "Create group courseops and add user courseuser",
                instruction:
                    "Create group `courseops` with a custom GID above 5000 (`groupadd -f -g 5100 courseops`), create `courseuser` with `useradd -m`, and append `courseuser` to `courseops` with `usermod -aG`.",
                command:
                    'groupadd -f -g 5100 courseops && (id courseuser >/dev/null 2>&1 || useradd -m -c "Course Trainee" courseuser) && usermod -aG courseops courseuser && id courseuser',
                help: {
                    feature: "groupadd -f -g, useradd and usermod -aG",
                    why: "Using `-aG` appends a supplementary group without wiping out any other groups the user already belongs to.",
                },
            },
            {
                id: "build-group-dir",
                title: "Build setgid collaboration directory /root/lab/course-share",
                instruction:
                    "Create `/root/lab/course-share`, assign its group owner to `courseops` with `chown root:courseops`, and set mode `2775` with `chmod 2775` so new files inherit the group.",
                command:
                    "mkdir -p /root/lab/course-share && chown root:courseops /root/lab/course-share && chmod 2775 /root/lab/course-share && ls -ld /root/lab/course-share",
                help: {
                    feature: "chown root:courseops and chmod 2775",
                    why: "The leading `2` sets the setgid bit (`rwxrwsr-x`), making new files created inside inherit `courseops` automatically.",
                },
            },
            {
                id: "configure-umask-file",
                title: "Record umask 0027 and create a masked file",
                instruction:
                    "Write `umask 0027` to `/root/lab/course-bashrc`, then run a subshell with `umask 0027` to create `/root/lab/course-share/masked.txt` (resulting in mode `640`) and save `umask -S` to `/root/lab/umask-symbolic.txt`.",
                command:
                    "printf 'umask 0027\\n' > /root/lab/course-bashrc && rm -f /root/lab/course-share/masked.txt && (umask 0027 && touch /root/lab/course-share/masked.txt && umask -S > /root/lab/umask-symbolic.txt) && stat -c '%a %G %n' /root/lab/course-share/masked.txt && cat /root/lab/umask-symbolic.txt",
                help: {
                    feature: "umask 0027 and umask -S",
                    why: "Mask `0027` strips group-write and all other-user bits from regular-file base `0666`, producing `0640` and symbolic `u=rwx,g=rx,o=`.",
                },
            },
            {
                id: "inspect-account-files",
                title: "Verify /etc/passwd, /etc/group and /etc/login.defs",
                instruction:
                    "Inspect the entries created for `courseuser` and `courseops` in `/etc/passwd` and `/etc/group`, and check `UMASK` and `UID_MIN` in `/etc/login.defs`.",
                command:
                    "grep '^courseuser:' /etc/passwd && grep '^courseops:' /etc/group && grep -E '^(UID_MIN|GID_MIN|UMASK)' /etc/login.defs",
                help: {
                    feature: "/etc/passwd, /etc/group and /etc/login.defs",
                    why: "Cross-checking account database files confirms UID/GID assignment, group membership and default home-directory mask policy.",
                },
            },
        ],
        success:
            "Verified: `courseops`, `courseuser`, setgid `/root/lab/course-share` (2775), `masked.txt` (640), `course-bashrc` and `umask-symbolic.txt` match the objective.",
    },
    {
        id: "course-ls-dir-pwd",
        categoryId: "course-cli-labs",
        title: "Master ls, dir, pwd and path-checking shell scripts",
        topic: "ls/dir flags, logical vs physical pwd and shell scripts",
        duration: 25,
        explanation:
            "Checked container lab adapted from Lectures 60–64. Practice `ls` flags (`-la`, `-lh`, `-F`, `-ltr`, `-lS`, `-i`, `-n`), `dir --group-directories-first`, comparing builtin `pwd -L` vs `pwd -P` and `/bin/pwd` via `type -a pwd`, and writing a `pwd`-checking shell script.",
        objective:
            "Create `/root/lab/nav-demo` and symlink `/root/lab/nav-link`, save `ls -la` and `dir --group-directories-first`, record `pwd -L` and `pwd -P`, and build an executable `/root/lab/check-pwd.sh` script.",
        environment: "container",
        checkId: "course-ls-dir-pwd",
        guidance: {
            lectures: "Lectures 60–64 · Basic Commands, ls, dir, pwd & Shell Script for pwd",
            summary:
                "These transcripts demonstrate core listing and path inspection: `ls` options (`-l`, `-a`, `-lh`, `-F`, `-r`, `-R`, `-ltr`, `-lS`, `-i`, `-n`, `alias`/`unalias`), `dir` options (`-1`, `-d`, `-g`, `-G`, `--author`, `--group-directories-first`, `-m`), shell builtin `pwd` vs `/bin/pwd` (`-L` logical vs `-P` physical, `$PWD`, `$OLDPWD`), and a conditional shell script checking `$(pwd)`.",
            keyPoints: [
                "`ls -la` includes hidden dotfiles; `-lh` adds human-readable sizes; `-F` appends `/` to directories; `-ltr` puts newest files last; `-lS` sorts largest first; `-i` prints inode numbers; `-n` prints numeric UID/GID.",
                "`dir` behaves like `ls` and supports `--group-directories-first`, `-1` (one per line), `-d` (directory entry itself), and `-m` (comma-separated).",
                "`type -a pwd` reveals both the shell builtin and `/usr/bin/pwd` (`/bin/pwd`): the binary supports `--version`, while `-L` preserves symlinks from `$PWD` and `-P` resolves the physical path.",
                "Store command output with `x=\"$(pwd)\"`, make scripts executable with `chmod +x`, and remember `$PWD` / `$OLDPWD` track current and previous working directories.",
            ],
        },
        references: [
            {
                workbookId: "course9",
                section: "Lectures 60–64 · ls, dir, pwd (-L/-P, /bin/pwd, $PWD/$OLDPWD) and pwd shell script",
                pages: [60, 64],
            },
        ],
        requirements: ["Runs in the isolated UBI 10 container lab."],
        steps: [
            {
                id: "prepare-nav-tree",
                title: "Create nav-demo directory, hidden file and symlink",
                instruction:
                    "Create `/root/lab/nav-demo/sub`, a hidden file `.hidden-note`, a regular file `readme.txt`, and a symbolic link `/root/lab/nav-link` pointing to `/root/lab/nav-demo`.",
                command:
                    "mkdir -p /root/lab/nav-demo/sub && printf 'secret\\n' > /root/lab/nav-demo/.hidden-note && printf 'hello\\n' > /root/lab/nav-demo/readme.txt && ln -sfn /root/lab/nav-demo /root/lab/nav-link",
                help: {
                    feature: "Hidden dotfiles and symbolic links",
                    why: "Creating both a hidden file and a symlink lets you observe how `ls -a`, `dir` and `pwd -L`/`-P` handle them.",
                },
            },
            {
                id: "compare-ls-dir",
                title: "Save ls -la and dir --group-directories-first outputs",
                instruction:
                    "Write `ls -la /root/lab/nav-demo` to `/root/lab/ls-all.txt` and `dir --group-directories-first -1 /root/lab/nav-demo` to `/root/lab/dir-first.txt` so `sub` appears first.",
                command:
                    "ls -la /root/lab/nav-demo > /root/lab/ls-all.txt && dir --group-directories-first -1 /root/lab/nav-demo > /root/lab/dir-first.txt && cat /root/lab/dir-first.txt",
                help: {
                    feature: "ls -la and dir --group-directories-first",
                    why: "`ls -la` reveals dotfiles and metadata while `--group-directories-first` separates subdirectories above regular files.",
                },
            },
            {
                id: "compare-pwd-modes",
                title: "Record logical (-L) vs physical (-P) pwd",
                instruction:
                    "Enter `/root/lab/nav-link` in a subshell and save `pwd -L` followed by `pwd -P` to `/root/lab/pwd-paths.txt`, and inspect `type -a pwd`.",
                command:
                    "(cd /root/lab/nav-link && { pwd -L; pwd -P; } > /root/lab/pwd-paths.txt) && type -a pwd && cat /root/lab/pwd-paths.txt",
                help: {
                    feature: "pwd -L vs pwd -P and type -a pwd",
                    why: "`pwd -L` keeps the symlink name from `$PWD`, whereas `pwd -P` resolves all symbolic links to the real path.",
                },
            },
            {
                id: "write-pwd-script",
                title: "Write and run executable /root/lab/check-pwd.sh",
                instruction:
                    "Create `/root/lab/check-pwd.sh` using `x=\"$(pwd)\"` to print `in target directory` when run inside `/root/lab/nav-demo` (or `outside target directory` otherwise), mark it executable with `chmod +x`, and test it.",
                command:
                    "cat <<'EOF' > /root/lab/check-pwd.sh\n#!/bin/bash\nx=\"$(pwd)\"\nif [ \"$x\" = \"/root/lab/nav-demo\" ]; then\n    echo \"in target directory\"\nelse\n    echo \"outside target directory\"\nfi\nEOF\nchmod +x /root/lab/check-pwd.sh && (cd /root/lab/nav-demo && /root/lab/check-pwd.sh)",
                help: {
                    feature: "Command substitution $(pwd) and chmod +x",
                    why: "Capturing `$(pwd)` in a script lets automation verify working-directory safety before modifying files.",
                },
            },
        ],
        success:
            "Verified: symlink, `ls -la`, directory-first `dir`, `pwd -L`/`-P` comparison and executable `check-pwd.sh` all passed.",
    },
    {
        id: "course-touch-cd-cat",
        categoryId: "course-cli-labs",
        title: "Control timestamps with touch, directory stacks and cat",
        topic: "touch timestamps, cd/pushd/popd and cat redirection",
        duration: 25,
        explanation:
            "Checked container lab adapted from Lectures 65–67. Practice `touch` timestamp controls (`-t`, `-r`, `-c`, `-a`, `-m`), navigating directories with escaped spaces plus `pushd`/`popd`, and combining, appending, sorting and numbering files with `cat`.",
        objective:
            "Set and copy file timestamps without creating excluded files, navigate an escaped-space directory with `pushd`/`popd`, and build sorted, line-numbered `/root/lab/combined-sorted.txt`.",
        environment: "container",
        checkId: "course-touch-cd-cat",
        guidance: {
            lectures: "Lectures 65–67 · touch Timestamps, cd/pushd/popd & cat Redirection",
            summary:
                "These transcripts detail file timestamp manipulation with `touch`, path navigation (`cd`, absolute vs relative paths, `..`, `~`, wildcards, backslash-escaped spaces, `pushd`/`popd`), and `cat` (`-n`, `-E`, `-T`, `>`, `>>`, `<`, piping into `sort`).",
            keyPoints: [
                "`touch -c <file>` updates timestamps only if the file already exists (never creates a new file); `-t YYYYMMDDhhmm` sets an explicit timestamp; `-r <ref>` copies another file's timestamps; `-a` / `-m` target access vs modification time.",
                "Use backslash escaping (`cd /root/lab/space\\ dir`) or quotes for paths containing whitespace, and use `pushd <dir>` / `popd` to jump into another directory and return cleanly.",
                "`cat` concatenates files, `>` overwrites, `>>` appends, `cat -n` numbers lines, `cat -E` marks line endings with `$`, `cat -T` shows tabs as `^I`, and `cat f1 f2 | sort` merges and sorts content.",
            ],
        },
        references: [
            {
                workbookId: "course9",
                section: "Lectures 65–67 · touch (-a/-m/-c/-t/-r), cd/pushd/popd and cat (-n/-E/-T, >, >>, sort)",
                pages: [65, 67],
            },
        ],
        requirements: ["Runs in the isolated UBI 10 container lab."],
        steps: [
            {
                id: "timestamp-files",
                title: "Set explicit and reference timestamps with touch",
                instruction:
                    "Create `/root/lab/stamp-ref.txt` with timestamp `202402231730` (`touch -t`), create `/root/lab/stamp-copy.txt` matching its timestamp (`touch -r`), and run `touch -c /root/lab/never-created.txt` to verify `-c` does not create missing files.",
                command:
                    "rm -f /root/lab/never-created.txt && touch -t 202402231730 /root/lab/stamp-ref.txt && touch -r /root/lab/stamp-ref.txt /root/lab/stamp-copy.txt && touch -c /root/lab/never-created.txt && stat -c '%y %n' /root/lab/stamp-ref.txt /root/lab/stamp-copy.txt",
                help: {
                    feature: "touch -t, -r and -c",
                    why: "`-t` and `-r` synchronize file timestamps deterministically, while `-c` guards scripts from creating unwanted empty files.",
                },
            },
            {
                id: "spaces-and-stack",
                title: "Use escaped spaces with mkdir, pushd and popd",
                instruction:
                    "Create `/root/lab/space dir` using backslash escaping (`space\\ dir`), jump into it with `pushd`, create `inside.txt`, and return with `popd`.",
                command:
                    "mkdir -p /root/lab/space\\ dir && (pushd /root/lab/space\\ dir >/dev/null && printf 'stacked\\n' > inside.txt && popd >/dev/null)",
                help: {
                    feature: "Escaped spaces and pushd/popd",
                    why: "Backslash-escaping whitespace keeps a directory name as a single argument, and `pushd`/`popd` remembers where to return.",
                },
            },
            {
                id: "cat-combine-sort",
                title: "Combine, append, sort and number lines with cat",
                instruction:
                    "Write `gamma` to `part1.txt`, write `alpha` and append (`>>`) `beta` to `part2.txt`, then pipe `cat part1.txt part2.txt | sort | cat -n` into `/root/lab/combined-sorted.txt`.",
                command:
                    "printf 'gamma\\n' > /root/lab/part1.txt && printf 'alpha\\n' > /root/lab/part2.txt && printf 'beta\\n' >> /root/lab/part2.txt && cat /root/lab/part1.txt /root/lab/part2.txt | sort | cat -n > /root/lab/combined-sorted.txt && cat -E /root/lab/combined-sorted.txt",
                help: {
                    feature: "cat, >>, sort and cat -n/-E",
                    why: "Combining `>>`, `sort` and `cat -n` lets you merge, order and inspect multi-file output without overwriting earlier lines.",
                },
            },
        ],
        success:
            "Verified: matched `touch` timestamps, absent `-c` file, `space dir/inside.txt` and sorted numbered `combined-sorted.txt` all passed.",
    },
    {
        id: "course-disk-find",
        categoryId: "course-cli-labs",
        title: "Analyze disk usage with df/du and search with find",
        topic: "df/du flags and find by name, type, empty, perm and size",
        duration: 25,
        explanation:
            "Checked container lab adapted from Lectures 68–70. Inspect filesystems and inodes with `df`, summarize directory usage while excluding patterns with `du`, and locate files by empty status, case-insensitive name and exact permission bits with `find`.",
        objective:
            "Build `/root/lab/find-course`, capture empty files, case-insensitive `.txt` files, `0755` executables and a `.log`-excluded `du -sh` summary.",
        environment: "container",
        checkId: "course-disk-find",
        guidance: {
            lectures: "Lectures 68–70 · Disk Space (df/du), Linux find & Finding Empty/Owned/Sized Files",
            summary:
                "These transcripts contrast filesystem-level `df` with directory-level `du`, then organize `find` into five core filters: name/type, permissions, owner/group, timestamps (`-mtime`/`-atime`/`-mmin`/`-cmin`/`-amin`) and size (`-size`), plus `-exec ... \\;`.",
            keyPoints: [
                "`df -h` shows human-readable filesystem space, `df -i` shows inode utilization, `df -T` prints filesystem types, and `-t <type>` / `-x <type>` include or exclude specific filesystem types.",
                "`du -sh <dir>` prints a directory's grand total, `du -ch` adds a total row across items, and `du --exclude='*.log'` omits matching patterns from totals.",
                "`find` filters by `-name`/`-iname` (case-insensitive), `-type f|d`, `-empty`, `-perm 0755` / `-perm /u=s`, `-user`/`-group`, `-mtime`/`-mmin`, and `-size +5k -size -50k`.",
                "Always inspect `find` matches first before pairing `-exec rm -f {} \\;` or `-exec chmod 755 {} \\;` so unintended files are never modified.",
            ],
        },
        references: [
            {
                workbookId: "course9",
                section: "Lectures 68–70 · df, du (--exclude) and find (-iname, -empty, -perm, -mtime, -size, -exec)",
                pages: [68, 70],
            },
        ],
        requirements: ["Runs in the isolated UBI 10 container lab."],
        steps: [
            {
                id: "inspect-disk-usage",
                title: "Inspect filesystem space, inodes and types with df",
                instruction:
                    "Run `df -h`, `df -i` and `df -T` to compare human-readable block usage, inode counts and filesystem types on the container.",
                command: "df -hT && df -i | head -n 6",
                help: {
                    feature: "df -hT and df -i",
                    why: "A volume can exhaust inodes before blocks; checking `-hT` and `-i` together gives the complete storage picture.",
                },
            },
            {
                id: "build-find-fixtures",
                title: "Create test files with mixed names, content and modes",
                instruction:
                    "Create `/root/lab/find-course` containing empty `empty.dat`, non-empty hidden `.secret`, `Notes.TXT`, `guide.txt`, `debug.log` and a `0755` file `script.sh`.",
                command:
                    "rm -rf /root/lab/find-course && mkdir -p /root/lab/find-course && touch /root/lab/find-course/empty.dat && printf 'hidden\\n' > /root/lab/find-course/.secret && printf 'upper\\n' > /root/lab/find-course/Notes.TXT && printf 'lower\\n' > /root/lab/find-course/guide.txt && printf 'verbose log\\n' > /root/lab/find-course/debug.log && printf '#!/bin/bash\\necho ok\\n' > /root/lab/find-course/script.sh && chmod 0755 /root/lab/find-course/script.sh",
                help: {
                    feature: "Deterministic find fixtures",
                    why: "Placing one empty file, mixed-case `.txt` names and one `0755` file makes each `find` predicate immediately verifiable.",
                },
            },
            {
                id: "run-find-and-du",
                title: "Run find predicates and du --exclude",
                instruction:
                    "Save empty files (`-type f -empty`) to `/root/lab/empty-files.txt`, case-insensitive `.txt` files (`-iname '*.txt'`) to `/root/lab/txt-files.txt`, `0755` files (`-perm 0755`) to `/root/lab/exec-files.txt`, and `du -sh --exclude='*.log'` to `/root/lab/disk-summary.txt`.",
                command:
                    "find /root/lab/find-course -type f -empty | LC_ALL=C sort > /root/lab/empty-files.txt && find /root/lab/find-course -type f -iname '*.txt' | LC_ALL=C sort > /root/lab/txt-files.txt && find /root/lab/find-course -type f -perm 0755 | LC_ALL=C sort > /root/lab/exec-files.txt && du -sh --exclude='*.log' /root/lab/find-course > /root/lab/disk-summary.txt && cat /root/lab/empty-files.txt /root/lab/txt-files.txt /root/lab/exec-files.txt /root/lab/disk-summary.txt",
                help: {
                    feature: "find -empty, -iname, -perm and du --exclude",
                    why: "Quoting `'*.txt'` and `'*.log'` stops the shell from expanding wildcards before `find` and `du` receive them.",
                },
            },
        ],
        success:
            "Verified: `empty-files.txt`, `txt-files.txt`, `exec-files.txt` and `.log`-excluded `disk-summary.txt` match the objective.",
    },
    {
        id: "course-grep-mastery",
        categoryId: "course-cli-labs",
        title: "Search and filter text with advanced grep options",
        topic: "grep whole-word, regex, context, invert, filenames and byte offsets",
        duration: 25,
        explanation:
            "Checked container lab adapted from Lectures 71–73. Go beyond basic `grep` with case-insensitive whole-word matching (`-iw`), context lines (`-A`/`-B`/`-C`), multi-pattern inversion (`-v -e`), match counting (`-c`), file listing (`-l`), only-matching (`-o`), line numbers (`-n`) and zero-based file byte offsets (`-b`).",
        objective:
            "Filter `/root/lab/grep-demo.txt` and `grep-extra.txt` with `grep -iw`, `grep -v -e`, `grep -l` and `grep -nb`.",
        environment: "container",
        checkId: "course-grep-mastery",
        guidance: {
            lectures: "Lectures 71–73 · Uses of grep, Context/Invert/Recursive & Count/Filename/Byte-Offset",
            summary:
                "These transcripts cover `grep` from literal single- and multi-file searches through regex repetition (`*`, `?`, `+`, `{n,m}`), `-w` whole-word boundaries, `-A`/`-B`/`-C` context lines, `-r` recursive search, `-v` + multiple `-e` inverted filters, `-c` counts, `-l` filenames, `-o` match-only, `-b` file byte offset and `-n` line numbers.",
            keyPoints: [
                "`grep -w` matches complete words so searching `is` skips substrings like `this`; combine `-iw` for case-insensitive whole-word matching.",
                "Context flags: `-A N` shows N lines after a match, `-B N` shows N lines before, and `-C N` shows N lines on both sides.",
                "`grep -v -e pat1 -e pat2` excludes lines matching any listed pattern; `-r` searches directories recursively; `-l` prints only matching filenames; `-c` counts matching lines.",
                "`grep -n` prefixes 1-based line numbers, `-o` prints only the matched substring, and `-b` prints the 0-based byte offset from the start of the file (not the column within the line).",
            ],
            releaseNote:
                "Lecture 72 mentions `GREP_OPTIONS=--color=auto`; GNU grep deprecated `GREP_OPTIONS`—pass `--color=auto` directly or via a shell alias instead.",
        },
        references: [
            {
                workbookId: "course9",
                section: "Lectures 71–73 · grep (-i, -w, -A/-B/-C, -r, -v -e, -c, -l, -o, -b, -n)",
                pages: [71, 73],
            },
        ],
        requirements: ["Runs in the isolated UBI 10 container lab."],
        steps: [
            {
                id: "create-grep-corpus",
                title: "Create multi-file grep practice fixtures",
                instruction:
                    "Create `/root/lab/grep-demo.txt` containing `this line has substring`, `status is alpha`, `mode IS beta`, `gamma ready` and `delta active`, plus `/root/lab/grep-extra.txt` containing `gamma backup`.",
                command:
                    "printf 'this line has substring\\nstatus is alpha\\nmode IS beta\\ngamma ready\\ndelta active\\n' > /root/lab/grep-demo.txt && printf 'gamma backup\\n' > /root/lab/grep-extra.txt",
                help: {
                    feature: "Multi-file grep fixtures",
                    why: "Having `this`, `is`, `IS`, `alpha`, `beta`, `gamma` and `delta` across two files tests word boundaries, inversion and `-l`.",
                },
            },
            {
                id: "word-and-invert",
                title: "Run whole-word (-iw) and multi-pattern invert (-v -e)",
                instruction:
                    "Write whole-word case-insensitive matches for `is` (`grep -iw is`) into `/root/lab/grep-word.txt` (excluding `this`), and write lines excluding both `alpha` and `beta` (`grep -v -e alpha -e beta`) into `/root/lab/grep-invert.txt`.",
                command:
                    "grep -iw is /root/lab/grep-demo.txt > /root/lab/grep-word.txt && grep -v -e alpha -e beta /root/lab/grep-demo.txt > /root/lab/grep-invert.txt && grep -C 1 gamma /root/lab/grep-demo.txt",
                help: {
                    feature: "grep -iw, -v -e and -C",
                    why: "`-w` enforces word boundaries so `this` does not match `is`, while multiple `-e` flags with `-v` filter out several patterns at once.",
                },
            },
            {
                id: "files-count-offsets",
                title: "List matching files (-l) and record line/byte offsets (-nb)",
                instruction:
                    "Write filenames containing `gamma` (`grep -l gamma`) sorted into `/root/lab/grep-files.txt`, and write line number plus 0-based byte offset (`grep -nb delta`) into `/root/lab/grep-offset.txt`.",
                command:
                    "grep -l gamma /root/lab/grep-demo.txt /root/lab/grep-extra.txt | sort > /root/lab/grep-files.txt && grep -nb delta /root/lab/grep-demo.txt > /root/lab/grep-offset.txt && cat /root/lab/grep-files.txt /root/lab/grep-offset.txt",
                help: {
                    feature: "grep -l and grep -nb",
                    why: "`-l` reports only file paths across multi-file searches, and `-nb` reports both the 1-based line number and 0-based file byte offset.",
                },
            },
        ],
        success:
            "Verified: `grep -iw`, `grep -v -e`, `grep -l` and `grep -nb` outputs all match the objective.",
    },
];
