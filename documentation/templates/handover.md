<!-- Handover pack: everything a client's team needs to run, change and support a system we built.
     Write it as if we will never be reachable again. Link to the runbooks and the technical design. -->

# [System] handover

Handed over to [Client team] on [date]. Prepared by [Name, Role], Softechinfra.

## What the system does

[Two or three sentences: who uses it, for what, and the parts it has.]

## Where everything is

| Thing | Where | Who has access |
|---|---|---|
| Source code | [Repository] | [Names or roles] |
| Hosting | [Provider, project name] | [Names or roles] |
| Domains and DNS | [Registrar] | [Names or roles] |
| Third-party services | [Each service and what it's for] | [Names or roles] |
| Secrets | [Where they are stored; never the values] | [Names or roles] |
| Documentation | [Links] | Everyone |

## Running it

- **Deploying a change:** [the steps, or a link to the runbook]
- **Backups:** [what, how often, where, how to restore (link to the runbook)]
- **Monitoring and alerts:** [what is watched, who gets alerts]
- **Costs:** [the services that bill, roughly how, and who pays]

## Changing it

- **How the code is organised:** [link to the technical design]
- **How to run it locally:** [link to the README]
- **Tests:** [how to run them and what they cover]

## Known issues and limits

| Issue | Impact | Workaround |
|---|---|---|
| [Issue] | [Impact] | [Workaround] |

## Handover checklist

- [ ] Access transferred and our access removed or agreed
- [ ] Credentials rotated after transfer
- [ ] Runbooks walked through with [names]
- [ ] Open issues listed above and agreed
- [ ] Support after handover: [what is included, until when]

Signed off by [Name, Role, Client] on [date].
