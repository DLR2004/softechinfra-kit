<!-- API reference: one resource per page. Complete and consistent beats friendly. Every example uses made-up
     data labelled Sample, and every field in the response is described. -->

# [Resource] API

[What this resource is, in one sentence.] Base URL: `https://[host]/api/v1`

## Authentication

[How to authenticate: header name and format. Never put a real key in the docs; use `YOUR_API_KEY`.]

## [List] [resources]

`GET /[resources]`

[What it returns, in one sentence.]

### Query parameters

| Name | Type | Required | Description |
|---|---|---|---|
| `[date]` | string (YYYY-MM-DD) | No | [What it filters. Default: today] |
| `[status]` | string | No | [One of `booked`, `arrived`, `done`] |
| `limit` | integer | No | [Up to 100. Default: 20] |

### Request

```bash
curl https://[host]/api/v1/[resources]?date=2026-12-07 \
  -H "Authorization: Bearer YOUR_API_KEY"
```

### Response (Sample)

```json
{
  "data": [
    { "id": "apt_1042", "patient": "Sample Patient", "time": "11:30", "status": "booked" }
  ],
  "next_cursor": null
}
```

| Field | Type | Description |
|---|---|---|
| `id` | string | [Unique ID, starts with `apt_`] |
| `status` | string | [Meaning of each value] |

## [Create] a [resource]

`POST /[resources]`

[Same shape: parameters or body fields, request, response, fields.]

## Errors

| Status | Code | Meaning | What to do |
|---|---|---|---|
| 400 | `invalid_date` | [Meaning] | [Fix] |
| 401 | `unauthorised` | The key is missing or wrong | Check the `Authorization` header |
| 409 | `slot_taken` | [Meaning] | [Fix] |

## Limits

[Rate limits, page sizes, time zones, idempotency.]

---
Owner: [role] · Last checked: [date] · Applies to: API v[1]
