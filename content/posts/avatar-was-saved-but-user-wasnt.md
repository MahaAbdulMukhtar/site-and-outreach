---
title: "My Avatar was saved but my user wasn't"
date: "2027-01-01"
draft: true
---
 
## The problem
A signup can look complete at first glance while the user still never reaches the database. The same happened with me last month when I was testing the signup page for my project.
I noticed the problem when I filled the signup form with details and added an avatar then I submit the form and on frontend it shows nothing unusual, it successfully submitted, the avatar also saved and uploaded to the folder but on backend there was some problem, the activation email failed to generate and so the user data also not reaching the database. 
An avatar was present in the `uploads` folder. That was a good sign, but it did not prove that signup was complete. I needed to find the exact stage that stopped the request.

The signup flow has several independent stages
1. Validate the submitted form and data.
2. Receive image/avatar with Multer.
3. Store the image in correct location.
4. Create or activate the user.
5. Send an activation email.
6. Open/Click the activation link.
7. Save the user in MongoDB.
8. Return a success response

So the expected signup flow was to send the form data, save the avatar, create the user, activate the user, save the user, and finish with a success response. So, need to figure out at what stages we are getting the problem by investigating stage by stage.

“Success in one stage does not prove success in the next stage.”

## What I tried
I checked the browser response. The server returned `400 Bad Request`. Later it returned `500 Internal Server Error`.
The 400 message meant that the server understood the request but rejected it. The 500 meant that the server had stopped because of an unexpected problem. These responses told me that the request was reaching the backend. They did not tell me why the database stayed empty.
Next, I checked the `uploads` folder to find the selected avatar. It was there. I also checked the MongoDB collections and expected to find a user document.
The avatar file existed and in correct location, but the user did not. This was my first clue. Multer had saved the file, but a successful file upload did not prove that signup reached the database.
I restarted the backend and tried signup again with an unused email. I expected that this would remove the duplicate-email problem. The request still ended with 500.
Then I checked the backend terminal. I expected to see the exact name or property that caused the error. The signup controller called `sendMail`, but it did not import that function.

This is a real example of the mismatch I found:

```js
// The mailer helper used one name...
let trasporter;
// ...but the other line used a different name.
transporter.sendMail(...);
```

In the real code, the mail helper also read `options.mail`, but the controller supplied `email`. JavaScript could not find one value or one variable in the places that the code expected.

```js
// The controller supplied "email". But it was using mail
const recipient = options.mail;
```

I traced the signup controller next to see whether it receive the text fields and the uploaded avatar. It did receive the avatar, because the file had appeared in `uploads`.

The controller created a JavaScript object for the user. It looked similar to this:

```js
const user = {
  name,
  email,
  password,
  avatar: fileUrl,
};
```

But this object was only stored in server memory. The signup handler did not call `User.create(user)` or `new User(user).save()`. MongoDB had nothing to save.

I also compared the avatar value with the Mongoose schema. I expected the avatar to be an object. The schema needed `public_id` and `url`. The controller had passed a string instead.
This mismatch could prevent `User.create()` from passing Mongoose validation. I could not yet blame the database because no insert was happening in this handler.
I found that the activation flow had a separate job. The signup request sent activation information, but the actual database write happened only when the activation endpoint ran.
I corrected the variable names and the mailer recipient field. I also checked that the Multer destination matched the folder. I did not move on until I could send an activation email.
Then I opened the activation link. I expected the route to validate the token and create the user. I watched the backend response and checked the MongoDB database name and `users` collection.
Finally, I saw the user record. The output of this verification was simple:
```text
Avatar file: saved in uploads/
Activation response: success
MongoDB collection: user record found
```
## What worked and why
The fix worked because it repaired the full chain instead of changing only the browser message.
Multer saved the avatar to the correct folder. The mail helper used the correct recipient property. The activation route received the link and ran the database write. The Mongoose document also matched the schema shape.
`User.create()` was the important database step. It validated the user data and inserted the document. Before that point, variables and files could exist without any MongoDB record.
The 500 response also made more sense after this. The problem was not one single database query. It was a set of mismatches across the controller, mailer, Multer configuration, schema, and activation route.

## What I would do differently
I would trace the request before writing another fix. I would record the browser response, the backend terminal output, the upload result, and the activation result in one list.
I would also verify each stage with a clear question. Did Multer receive the file? Did the mail helper receive the recipient? Did the activation route run `User.create()`? Did Mongoose find the expected database and collection?
I would not treat an uploaded avatar as success. I would not treat an email arrival as success. I would define success as a validated MongoDB record created by the expected route.

