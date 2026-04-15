# Install

These are Claude Code skills. They load automatically when their triggers match your prompt.

## Option 1: Copy into your Claude skills folder

Skills live in `~/.claude/skills/` (Mac/Linux) or `C:\Users\<you>\.claude\skills\` (Windows).

```bash
# Mac/Linux
git clone https://github.com/avien19/pro-site-builder.git
cp -r pro-site-builder/*/  ~/.claude/skills/

# Windows (PowerShell)
git clone https://github.com/avien19/pro-site-builder.git
Copy-Item -Recurse pro-site-builder\* $env:USERPROFILE\.claude\skills\ -Exclude README.md,INSTALL.md,LICENSE,.gitignore
```

Restart Claude Code and the skills will be available.

## Option 2: Symlink for live updates

If you want `git pull` to update your installed skills automatically:

```bash
# Mac/Linux
cd ~/.claude/skills
ln -s /path/to/pro-site-builder/pro-site-builder .
ln -s /path/to/pro-site-builder/project-discovery .
# ... one per skill

# Windows (PowerShell as admin)
cd $env:USERPROFILE\.claude\skills
New-Item -ItemType SymbolicLink -Path pro-site-builder -Target C:\path\to\pro-site-builder\pro-site-builder
# ... one per skill
```

## Option 3: Install one skill at a time

Don't want the whole pipeline? Copy individual skill folders:

```bash
cp -r pro-site-builder/seo-complete ~/.claude/skills/
cp -r pro-site-builder/booking-system ~/.claude/skills/
```

## Verify installation

In Claude Code, ask:

> "What skills are available for building websites?"

You should see the skills listed. Or try triggering one:

> "Build me a website for a restaurant called [name]"

The `pro-site-builder` orchestrator should activate.

## Requirements

- Claude Code CLI installed
- Node.js 20+ (for Next.js 16)
- Git
- Optional but recommended: `gh` CLI (for GitHub operations)
