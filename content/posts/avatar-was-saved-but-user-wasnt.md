---
title: "My Avatar was saved but my user wasn't"
date: "2027-01-01"
draft: true
---
 
## The problem

The signup request uploaded and saved the avatar, but no user appeared in MongoDB. I expected signup to create the account, and I needed to find which stage stopped.

## What I tried

1. Checked the browser response. It changed from `400 "User already exists"` to `500 Internal Server Error`, this shows that signup was failing at different stages. (Clue)
2. Checked the `uploads` folder. The avatar appeared there, but the user collection stayed empty; this showed that file upload and database signup were separate steps. (Clue)
3. Restarted the backend and retried signup with an unused email. The `500` continued, so it did not confirm or fix the server problem. (Failed)
4. Checked Multer's destination. It used `upload/`, while the project folder was `uploads/`; correcting this stopped a separate avatar-file path issue but did not help in this one error. (Did not help)
5. Checked the mail helper. It read `options.mail`, while the controller supplied `email`; fixing this recipient mismatch restored the activation-email stage. (Progress)
6. Checked the avatar value against the Mongoose User schema. The controller passed a string where the schema needed `public_id` and `url`; correcting the value shape made the user data valid. (Progress)
7. Checked the controller for a database write. The signup handler created a JavaScript object but did not call `User.create()` or `save()`; the database write belonged to the activation route. (Clue)
8. Checked the activation flow end to end. Opening the activation link ran the expected database write and returned a successful response. (Progress)
9. Checked the correct MongoDB database and `users` collection. The flow was only fixed after the new user record appeared.

## What worked and why

The fix worked when each stage was corrected and the activation route successfully called `User.create()` so Mongoose could validate and save the user. The avatar, email, activation, and database stages had to complete in that order.

## What I would do differently

I would trace one request from the browser to Multer, mailer, activation route, and MongoDB before changing code, and I would verify a database record only after the expected write ran.