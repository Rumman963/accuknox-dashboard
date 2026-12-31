# CNAPP Dashboard – Front-End Trainee Assignment

A dashboard page where every category and widget comes from a JSON file. You can add, remove and search widgets, and the state is managed with Zustand.

**Live demo:** https://accuknox-dashboard-eta.vercel.app/

## Features

| Requirement | How it works |
| --- | --- |
| Dashboard built from JSON | `src/data/dashboard.json` holds the categories, and each category holds its widgets. The page renders whatever is in this file. |
| Add / remove widgets | Click **+ Add Widget** on a category (or the top button), enter a widget name and text, and it is added to that category. |
| Remove with cross icon | Every widget has an **×** icon that removes it from its category. |
| Remove by unchecking | In the **Add Widget** panel, each tab (CSPM, CWPP, Image, Ticket) lists that category's widgets. Untick a widget and press **Confirm** to hide it, or tick it to bring it back. |
| Search | The header search filters widgets on the dashboard. The search box in the panel searches the full list of widgets across all categories. |
| Notifications | The bell icon shows a log of recent actions (widget added, removed, shown or hidden, dashboard reset) with an unread count, "Mark all read" and "Clear". |
| Profile menu | The profile icon opens a menu with a widget summary, "Reset dashboard" and "Clear saved data". |
| State management | Zustand store in `src/store/useDashboardStore.ts`. Changes are saved in localStorage, so they survive a page refresh. The refresh button resets to the JSON defaults. |

## Tech stack

- React 19 + TypeScript
- Vite
- Zustand (state management)
- Tailwind CSS
- Charts are plain SVG components, so there is no chart library

## Run locally

You need Node.js 18 or newer.

```bash
git clone <your-repo-url>
cd accuknox-dashboard
npm install
npm run dev
```

Then open http://localhost:5173.

Other commands:

```bash
npm run build     # production build in dist/
npm run preview   # serve the production build
npm run lint      # lint the code
```

## Project structure

```
src/
  data/dashboard.json        categories and widgets (the JSON config)
  store/useDashboardStore.ts Zustand store: add, remove, show/hide, search, reset
  components/
    Header.tsx               breadcrumb and global search
    CategorySection.tsx      one category with its widgets and the Add Widget card
    WidgetCard.tsx           a single widget card with the remove icon
    AddWidgetDrawer.tsx      side panel: tabs, checkboxes, search, new widget form
    charts/                  DonutChart and StackedBar (SVG)
  App.tsx                    page layout
```

## JSON format

```json
{
  "title": "CNAPP Dashboard",
  "categories": [
    {
      "id": "cspm",
      "name": "CSPM Executive Dashboard",
      "shortName": "CSPM",
      "widgets": [
        {
          "id": "cloud-accounts",
          "name": "Cloud Accounts",
          "type": "donut",
          "visible": true,
          "segments": [{ "label": "Connected", "value": 2, "color": "#4f6bed" }]
        }
      ]
    }
  ]
}
```

Widget `type` can be `donut`, `bar`, `empty` (shows "No Graph data available!") or `text`. Widgets added from the UI are `text` widgets. `visible: false` means the widget is in the category list but hidden from the dashboard.
