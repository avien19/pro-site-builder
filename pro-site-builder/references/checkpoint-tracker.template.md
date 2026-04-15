# Checkpoint Tracker

Resume this build if Claude is restarted. Copy this file to `.claude/plans/checkpoint-tracker.md` in the project.

```
project: [NAME]
started: [DATE]
current_checkpoint: 0

checkpoint_1_plan:
  status: pending | approved | skipped
  timestamp: 
  notes: 

checkpoint_2_foundation:
  status: pending | approved | skipped
  timestamp: 
  notes: 

checkpoint_3_components:
  status: pending | approved | skipped
  timestamp: 
  notes: 

checkpoint_4_features:
  status: pending | approved | skipped
  timestamp: 
  features_run:
    - booking-system: yes | no
    - gallery-lightbox: yes | no
    - menu-tabs: yes | no
  notes: 

checkpoint_5_launch:
  status: pending | approved | skipped
  timestamp: 
  deploy_url: 
  github_repo: 
  notes: 
```

## How to resume

If this file exists in the project, read `current_checkpoint` and skip ahead to the next pending step. Don't redo completed checkpoints.
