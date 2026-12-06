<!-- Runbook or SOP: one procedure, for the person on duty, possibly under pressure. Short sentences, one action
     per step, every command copyable, a way back if it goes wrong. A4 version: ../../design-system/documents/templates/sop.html. -->

# [Procedure, e.g. Restore the booking database from backup]

**Use this when:** [the trigger, e.g. bookings are missing or corrupted].
**Time:** about [30 minutes]. **Risk:** [low / medium / high, and why].

## Who

| Role | Responsible | Accountable | Consulted | Informed |
|---|---|---|---|---|
| [On-call engineer] | ✓ | | | |
| [Delivery lead] | | ✓ | | |
| [Client contact] | | | | ✓ |

## Before you start

- [ ] [Access you need: production console, the backup bucket]
- [ ] [Tell: the client contact, by [channel]]
- [ ] [Check: the latest backup time, with this command]

```bash
[command]
```

## Steps

1. [Action]. Expected: [what you should see].
   ```bash
   [command]
   ```
2. [Action]. Expected: [result].
3. [Action]. Expected: [result].

## Check it worked

- [ ] [Observable check, e.g. today's bookings appear on the schedule]
- [ ] [Second check]

## If it goes wrong: roll back

1. [Step back to the last good state]
2. [Who to call]

## Escalation

| When | Contact | How |
|---|---|---|
| [After 30 minutes without progress] | [Role] | [Channel] |

## Revision history

| Version | Date | Change | By |
|---|---|---|---|
| 1.0 | [6 Dec 2026] | First version | [Name] |

---
Owner: [role] · Last tested: [date]
