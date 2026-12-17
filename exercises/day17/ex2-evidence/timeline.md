# Action timeline · user kwatanabe · Tue 16 Feb 2027 (times SGT, from the front-end log)

| Time | Action | Note |
|---|---|---|
| 11:31:02.110 | Click **Capture** | |
| 11:31:02.230 | Click **Capture** | Second click 120 ms later; button was still enabled |
| 11:31:02.655 | POST /api/trades → 201 T-27-014 | |
| 11:31:02.702 | POST /api/trades → 201 T-27-015 | Same counterparty, volume and price |
| 11:31:05.004 | Click **Refresh price** | |
| 11:31:05.390 | Click **Refresh price** | |
| 11:31:05.912 | GET /api/prices → 200 (3.31, at 11:31:05.391) | Response to the second click arrives first |
| 11:31:06.240 | GET /api/prices → 200 (3.24, at 11:31:05.004) | Older price arrives last and is shown |
| 11:36:40.020 | Click **Refresh price** | |
| 11:36:40.021 | (no network request) | Price on screen still 3.24 from 11:31 |
