# Data Dashboard Part 2

This is a Vite + React app implementing Unit 6 Project 6 (Data Dashboard Part 2). It continues from Part 1 with added data visualizations and dynamic routing to display detailed information about individual data points.

## Unit 6: Project 6 - Data Dashboard Part 2

### Overview
It's time to continue telling a story with Data Dashboard Part 2! In Part 1, you created the dashboard view of a dataset of your choosing. This week, you will add data visualizations to the dashboard view and then construct a detail view containing more info related to a given data point. You will implement dynamic links using React Router, giving each data point listed on your dashboard a unique link to a corresponding detail view.

*View an exemplar of the project [here](https://genuine-quokka-305ef2.netlify.app/)!*

### 🎯 Goals
By the end of this assignment you will be able to...

- Use React Router to build navigation around the application
- Use `Link` to dynamically generate a list of routes
- Use `useParams()` hook to extract parameters from a URL
- Install and integrate an npm library into an existing React app

---

## Required Features
- **Clicking on an item in the list view displays more details about it**
- Clicking on an item in the dashboard list navigates to the detail view for that item
- Detail view includes extra information not included in the dashboard view
- The same sidebar is displayed in detail view as in dashboard view
- **Each detail view of an item has a direct, unique link to that item's page**
- **The app includes at least two unique charts developed using the fetched data that tell an interesting story**
- At least two charts should be incorporated into the dashboard view of the site
- Each chart should describe a different aspect of the dataset

### Screenshot
A simple version of the app with all the required features implemented:

[![Screenshot of app with core features implemented](https://courses.codepath.org/course_images/web102/project6/screenshot.png)](https://courses.codepath.org/course_images/web102/project6/screenshot.png)

## Stretch Features
- The site's customized dashboard contains more content that explains what is interesting about the data
  - *e.g., an additional description, graph annotation, suggestion for which filters to use, or an additional page that explains more about the data*
- The site allows users to toggle between different data visualizations

## Resources
- [React Router: Routing](https://reactrouter.com/start/declarative/routing)
- [Recharts Documentation](https://recharts.org/en-US/)

## Hints & Tips

**Help! I don't know where to start!**
- Refresh your memory of this unit's concepts using the lab. What code will be similar? What do you need to change?

**Which data visualization libraries should I use for my project?**
- We recommend using [Recharts](https://recharts.org/en-US/). The documentation provides examples and code snippets for you to test and add to your project.
- Here are some other data visualization libraries:
  - **[React-chartjs-2](https://react-chartjs-2.js.org/)**
  - **[React vis](https://uber.github.io/react-vis/documentation/welcome-to-react-vis)**
  - **[React Trend](https://unsplash.github.io/react-trend/)**
  - **[VX](https://vx-demo.vercel.app/)**

**I'm stuck on something!**
- Use AI to brainstorm ideas for your code and understand why your code isn't working
- Check the [CodePath Slack](http://codepath.slack.com/) for support

## Local Setup

Install dependencies and start the dev server:

```
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Implementation Checklist

Check off each feature as you complete it by changing `[ ]` to `[x]`.

- [ ] **Clicking on an item in the list view displays more details about it**
- [ ] Clicking on an item in the dashboard list navigates to the detail view for that item
- [ ] Detail view includes extra information not included in the dashboard view
- [ ] The same sidebar is displayed in detail view as in dashboard view
- [ ] **Each detail view of an item has a direct, unique link to that item's page**
- [ ] **The app includes at least two unique charts developed using the fetched data**
- [ ] At least two charts are incorporated into the dashboard view
- [ ] Each chart describes a different aspect of the dataset
- [ ] React Router is used to build navigation around the application
- [ ] `Link` component is used to dynamically generate a list of routes
- [ ] `useParams()` hook is used to extract parameters from a URL
- [ ] An npm library for data visualization is installed and integrated

## Submission Guidelines

For more details on submission instructions, follow the guidelines on the [Submitting Coursework](https://courses.codepath.org/courses/web102/pages/submitting_coursework) page.

- Make sure you are adding and committing files in git as you complete features and milestones
- Be sure to **include a README** containing a GIF walkthrough of your project
- Use the [README TEMPLATE](https://courses.codepath.org/snippets/web102/readme_templates/project6_readme_template?raw=true)
- It is important that you follow the same layout as the README template so that we can easily access your work
- Be sure to check off each feature that is implemented in your submission by changing `[ ]` to `[x]` in the Implementation Checklist
- **Submission deadline:** Sunday, July 12th at 11:59PM MST (with 48-hour extension available)
- **Don't forget to resubmit through the course portal with your updated GIF recording!**

## API Security Note

This project currently uses a public API that does not require authentication (Open Brewery DB). If you later switch to an API that requires an API key or secret, do not commit secrets to the repository. Use an environment variable and a `.env` file that is added to `.gitignore`.

Example:

- Add `.env` to `.gitignore`
- Create a `.env` locally with `VITE_API_KEY=your_key_here`
- Access in code with `import.meta.env.VITE_API_KEY`

See `.env.example` for placeholder variables.
