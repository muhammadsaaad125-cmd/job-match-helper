# Contributing

## Add skills for your profession

1. Open `src/skills.js`.
2. Add a line such as:

   ```js
   { name: "Phlebotomy", group: "Healthcare", aliases: ["phlebotomy", "taking blood"] },
   ```

3. If an alias is also an ordinary word, start it with `=` to make it case-sensitive, for example `"=Excel"`.
4. Run `npm test` and open a pull request.

## Report a problem

Open an issue with the advert wording that gave a wrong result. Remove personal details first, and never post your full CV.

## Ground rules

- CV text must never leave the user's browser.
- The tool must not claim skills the user's CV does not show.
- The tool must not submit applications automatically.
