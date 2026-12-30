# AI Log

## My 3 best prompts

1. "Give me a plan for this assignment step by step."
2. "Explain the GET and POST code line by line."
3. "Give me test examples for every status code."

## One mistake AI made, and how I fixed it

Broken JSON in POST or PATCH gave error 500, not 400.
I added `.catch(() => null)` after `request.json()` and used `body?.`.

## How my 409 check works

I check all appointments.
If one has the same date and time and is not cancelled, I return 409.
If not, I save the new one.