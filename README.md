# Abdirahman Sheikh: portfolio

I grew up with signals that misfired. Now I fix the ones that get lost between business systems.

**Live site:** https://abdirahmansheikh413.github.io/abdirahmansheikh-personal-portfolio/

React and TypeScript, five pages: Home, Story, Work, Projects and Contact. The pages are built in [Floot](https://floot.com), and the same source builds this static site for GitHub Pages.

- `source/` is the code. Projects, jobs and links are all in `source/helpers/siteData.tsx`.
- Everything else at the top level is the built site that GitHub Pages serves.

## Change something

```sh
cd source
npm install
npm run dev      # see it locally
npm run build    # writes source/dist
rm -rf ../assets && cp -r dist/. ..
```

The version before this redesign is on the `previous-portfolio` branch.
