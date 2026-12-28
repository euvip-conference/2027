# Editing the EUVIP 2027 website online

Address of the editor: **https://euvip.org/2027/admin/**

You can change: announcements, important dates, the committee and photos, keynote speakers, special
sessions, sponsors, and the submission and registration links.

Other texts (calls, venue, author instructions) and the Call for Papers PDF are changed by the web chairs.
If you change a deadline, tell them, so that the PDF says the same.

## First time only (about 5 minutes)

1. Create a free account on https://github.com and send your user name to a web chair.
2. Accept the invitation to `euvip-conference` that GitHub sends you by email.
3. Open the editor, choose **Sign In Using Access Token**, and follow the link it shows to create your key
   ("token") on GitHub:
   - *Resource owner*: `euvip-conference`
   - *Expiration*: for example the end of the conference
   - *Repository access*: *Only select repositories*, then `euvip-conference/2027`
   - *Permissions*: *Contents*, **Read and write**
4. Copy the key and paste it in the editor. If GitHub says the key waits for approval, tell a web chair.

The key works like a password: do not send it to anyone. The browser remembers it; on a shared computer, sign
out at the end. If you lose it, delete it on GitHub and create another one.

## Every time

1. Open the editor and choose a section on the left, for example *Important dates*.
2. Click a line to change it, or **New** to add one. To remove one, tick its box and press **Delete**.
3. The right side shows how it will look on the website. When it is right, press **Save**.
4. Wait 1 to 2 minutes and reload the website.

**Save** publishes at once: there is no second confirmation.

- **Order**: press **Reorder**, move the lines, then press **Done**. Announcements are always shown newest first
  on the website; to see them that way in the editor, choose *Sort → Date, new to old*.
- **Committee**: each person has a *Role*. The roles and their order are in *Committee roles*. If you rename a role,
  choose the new name again for each of its members.
- **Photos**: any normal photo works. The editor makes it smaller and gives it a clean file name. Best is a
  square photo with some space around the head. Use photos you are allowed to publish.
- **Sponsor in an announcement**: switch on *This is about a sponsor or partner* to add a logo and a short text.
- **Extended deadline**: put the new date in *Date* and add the old one under *Earlier dates*. The website
  shows the old one crossed out.
- **Date not known**: leave it empty; the website shows "TBA".
- **Links inside a text**: for a page of this website write `/calls/` or `/committee/`; for another
  website write the full address.

## For web chairs

- Invite an editor: *github.com/euvip-conference → People → Invite member*, then in the repository `2027`,
  *Settings → Collaborators and teams → Add people*, role **Write**.
- Approve a key: *Organisation settings → Personal access tokens → Pending requests*.
- Remove an editor: remove the person from the organisation. Their key stops working.
- Undo a change: every save is a commit (*repository → Commits*), with the name of the editor.
