# Home Goods Search

A small product discovery page built around a 4,000 item home goods catalog with search, a live results grid, and lightweight filters. I focused on making it feel good to actually use instead of adding as many features as possible.

- **Live demo:** https://downshift-assignment.vercel.app
- **Walkthrough (Loom):** https://www.loom.com/share/2e89c9f07c68415db56f1c993dd98e7a

Loom's free tier only allows recordings up to 5 minutes, so I couldn't go into as much detail as I wanted. This README expands on the decisions I made while building the project.

## What I built

A single page with a search bar, a live results grid that updates as you type, and lightweight filters for category, brand, and stock status. I intentionally kept the scope focused on product discovery instead of building an entire ecommerce experience.

The goal wasn't to maximize features. The goal was to make the core search experience feel polished within the one hour time limit.

## Decisions and why

**I looked at the data before writing any UI.**

Before writing code, I explored the dataset to understand what I was working with. It contains around 4,000 products across 10 categories and 16 brands. The data also wasn't perfectly clean. Around 8% of prices were comma formatted strings or null, about 5% of ratings were null, some titles had inconsistent casing and extra whitespace, and roughly 5% of products were missing images.

I normalize everything once when the application loads so every component works with consistent data instead of handling those edge cases repeatedly.

**Search looks across multiple fields instead of just one.**

The search query is split into individual words. Every word has to match somewhere across the title, brand, category, or tags, but different words can match different fields.

For example, searching for `"kestrel lamp"` still returns Kestrel brand lamps even though the title itself doesn't contain the word "Kestrel."

I intentionally left the description field out of search matching. After looking through the dataset, the descriptions didn't add much useful information. Including them would have increased the number of matches without improving their quality.

**Search results are ranked by relevance.**

Exact title matches appear first. Products that only match through their brand, category, or tags appear lower. If multiple products have the same relevance score, review count is used as the tiebreaker.

**The search bar and results grid stay in sync.**

I considered three different approaches. An autocomplete only experience, a filter first browsing page, and a unified experience where one search drives both the suggestions and the results grid.

I chose the third approach because it works well whether someone knows exactly what they're looking for or they're simply browsing.

**An empty search still gives users something useful.**

Instead of showing a blank page when the search bar is empty, the application displays the highest reviewed products that are currently in stock. That gives users somewhere to start instead of asking them to think of a search before anything appears.

**I changed the purpose of the dropdown.**

My first version used the dropdown to display the same products that were already shown in the results grid. That created duplicate information and on mobile it even covered part of the page.

Instead, the dropdown now suggests ways to refine the current search. Typing "lamp" might suggest adding a brand or category. Selecting one of those suggestions appends to the current query instead of replacing it, so users can narrow their search without starting over.

**Filters support the search instead of replacing it.**

The category, brand, and in stock filters are intentionally simple. I avoided building a large sidebar or advanced filtering because I wanted the search experience to remain the primary way users discover products.

**The UI handles incomplete data gracefully.**

Products without a price display "Price unavailable." Products without reviews display "No reviews yet." Missing images show a placeholder instead of a broken image icon. Every image is displayed at the same aspect ratio so the grid stays visually consistent.

## Stack

- **React** for building the UI.
- **Vite** for development and bundling.
- **JavaScript (ES6+)** for application logic.
- **Plain CSS** for styling.
- **downshift** (the open source NPM package) for an accessible combobox and keyboard navigation.
- **Static JSON dataset** with no backend or database.

I intentionally kept the architecture simple. A router, backend, or state management library would have added complexity without adding much value for a single page application using a static dataset.

## Running locally

```bash
npm install
npm run dev
```

## On using AI

I used Claude Code throughout development as another tool in my workflow. It helped speed up implementation, but I still explored the dataset myself, made the product decisions, reviewed the generated code, and tested every meaningful change in the browser before moving on.

I also pushed back when I disagreed with an implementation. For example, I changed the purpose of the dropdown after realizing it duplicated the results grid, fixed a dark mode implementation that left white card backgrounds behind, and corrected an image layout issue that caused portrait photos to stretch product cards.

## What's next and the biggest tradeoff

The next feature I'd build would be a product detail page. The search experience already feels complete enough that the next logical step is giving users somewhere to go after finding an interesting product.

The biggest thing I'd watch is preserving the search experience. If someone opens a product and then presses the back button, I wouldn't want them to lose their search, filters, scroll position, or place in the results. If that happened, the application would technically have another feature, but the overall experience would feel worse.
