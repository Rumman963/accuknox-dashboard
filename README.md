# CNAPP Dashboard

Front-end trainee assignment for AccuKnox. A dashboard page where the categories and widgets are loaded from a JSON file, and widgets can be added, removed and searched.

Live: https://accuknox-dashboard-eta.vercel.app/

![Dashboard](docs/screenshots/dashboard.png)

## What it does

- The whole dashboard is built from `src/data/dashboard.json`. Each category has a list of widgets.
- Click "+ Add Widget" in a category, give the widget a name and some text, and it gets added to that category.
- Each widget has an × button to remove it.
- The Add Widget panel has a tab for each category (CSPM, CWPP, Image, Ticket). Unticking a widget there and pressing Confirm hides it. Ticking it brings it back.
- The search bar in the header filters the widgets on the page. The search box in the panel searches all widgets across every category.
- The bell icon shows recent changes (added, removed, reset). The profile icon has options to reset the dashboard or clear saved data.
- Changes are saved in localStorage, so they stay after a refresh. The refresh button next to Add Widget resets everything back to the JSON.

## Screenshots

Add Widget panel

![Add Widget panel](docs/screenshots/add-widget.png)

Search

![Search](docs/screenshots/search.png)

Notifications

![Notifications](docs/screenshots/notifications.png)

Mobile

<img src="docs/screenshots/mobile.png" alt="Mobile view" width="280" />

## Tech used

- React + TypeScript (Vite)
- Zustand for state, with its persist middleware for localStorage
- Tailwind CSS
- Charts are simple SVG components, no chart library

## Running it locally

Needs Node.js 18+.

```bash
git clone https://github.com/Rumman963/accuknox-dashboard.git
cd accuknox-dashboard
npm install
npm run dev
```

Open http://localhost:5173

To make a production build:

```bash
npm run build
npm run preview
```

## Folder structure

```
src/
  data/dashboard.json        categories and widgets
  store/useDashboardStore.ts Zustand store
  components/
    Header.tsx
    CategorySection.tsx
    WidgetCard.tsx
    AddWidgetDrawer.tsx
    NotificationMenu.tsx
    ProfileMenu.tsx
    charts/                  DonutChart, StackedBar
  hooks/useClickOutside.ts
  App.tsx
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

Widget types: `donut`, `bar`, `empty` and `text`. Widgets added from the UI are saved as `text`. If `visible` is false, the widget is still listed in the Add Widget panel but not shown on the dashboard.

Adding a new object to `categories` adds a new section and a new tab in the panel, no code changes needed.
