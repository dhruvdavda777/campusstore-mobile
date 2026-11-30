# CampusStore 🌿

A campus essentials browsing app built with Expo, React Native, TypeScript, and Expo Router. A forest-green and warm-paper theme, original local illustrations, five campus categories, and eight sample products.

Built progressively for [CampusStore assignments 1–5](https://github.com/mrinal1224/React-Native-2028/blob/main/assignments/1.md). All five milestones belong to this one project. The source stays close to the Class 1/2 concepts so it is easy to explain in a viva.

## Run locally

Use Node.js 22.13+ (Node 24 LTS recommended) and npm. Dependency versions follow the course repository's Expo SDK 58 stack.

```sh
npm install
npm start
```

Open with an Expo Go version compatible with SDK 58, or use an iOS simulator / Android emulator. For a browser preview:

```sh
npm run web
```

```sh
npm run typecheck
npm test
npm run export:web
```

The catalog and images are bundled locally; the app does not fetch catalog data. Search intentionally previews the typed query without filtering. ADD displays a product-specific “Cart is coming soon” alert. There is no cart, checkout, login, backend, or storage.

## Navigation

```text
Root Stack
├── Home / Explore tabs
│   └── tap any category → /category/[id]
│       ├── stocked category → two-column product FlatList
│       ├── room → valid empty collection
│       └── 999 → Category not found
└── unknown page → recovery screen
```

Mobile uses Expo Router native tabs, matching the course starter. Web uses Expo Router tabs for a browser preview. Category screens open above the tabs in the root Stack. Use the header Back button to return; recovery buttons also work when opening a link directly.

## Project structure

```text
assets/images/              Original local illustrations and tab icons
src/
  app/
    _layout.tsx             Root Stack and safe-area provider
    (tabs)/
      _layout.tsx           Home / Explore layout
      index.tsx             Home, controlled search, category grid
      explore.tsx           Browse every collection
    category/[id].tsx       Dynamic filtered catalog
    +not-found.tsx          Unknown-page recovery
  components/
    AppTabs.tsx             Native mobile tabs
    AppTabs.web.tsx         Web tab implementation
    CategoryCard.tsx         Typed category and press callback
    ProductCard.tsx          Typed product and ADD callback
    EmptyState.tsx           Reusable recovery view
  constants/theme.ts        Shared color palette
  data/
    categories.ts           Five categories
    products.ts             Eight products
    illustrations.ts        Bundled PNG data URIs for native Image
 tests/catalog.test.ts      Data-integrity and empty-state fixture tests
 docs/demo-checklist.md     Manual test and recording plan
 docs/progress.md           Latest milestone summary
```

## TypeScript models

```ts
type Category = { id: string; name: string; image: string };
type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};
```

`ProductCard` accepts `onAdd: (product: Product) => void`. The category screen owns the alert; the reusable card calls its callback with the selected product. Prices are numbers in data and receive the ₹ symbol in the UI. `quantity` describes the pack size, not cart state.

## Milestones

| Tag            | Changes                                                                                                                                |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `assignment-1` | Static home shell, campus header, TextInput, ScrollView, safe area, Flexbox and StyleSheet.                                            |
| `assignment-2` | Controlled search, clear action, trimmed preview, typed categories, reusable image cards and category alerts.                          |
| `assignment-3` | Native Home/Explore tabs, root Stack, dynamic category navigation, lookup and invalid-ID handling.                                     |
| `assignment-4` | Eight typed products, category filtering, reusable product cards, numeric prices and ADD alerts using ScrollView + map.                |
| `assignment-5` | Two-column FlatList, header/count, valid empty collection, invalid-route recovery, web alert support, documentation and catalog tests. |

Room Refresh deliberately has no products so the valid empty state is easy to demonstrate. Each of the other four categories has two products.

## Verification status

- Passed: three automated catalog tests covering unique IDs, four stocked categories, eight products, valid relationships, positive numeric prices, local image data, and distinct empty/invalid cases.
- Passed: TypeScript syntax checks and strict checking of the data modules.
- Pending: full app typecheck, Expo export, phone/browser interaction checks, screenshots and video. Installing dependencies in the initial workspace failed because `registry.npmjs.org` could not resolve. These checks must be completed after installation; screenshots have not been fabricated.
- A lockfile must be generated by the first successful `npm install` and committed before submission.

## Git history and GitHub preparation

The initial workspace disallowed creating `.git`. The delivery therefore includes **`campusstore-history.bundle`**, a portable Git repository containing the actual progressive commits and all five tags. Restore it into a new sibling directory from the delivered folder:

```sh
git clone ./campusstore-history.bundle ../campusstore-mobile
cd ../campusstore-mobile
git log --oneline --decorate
git tag --list 'assignment-*'
```

The initial milestones use a clearly marked local student author identity. Configure your preferred Git name/email before making further commits. After checking the app and creating your own GitHub repository named `campusstore-mobile`, connect that repository and push `main` plus the five tags. No remote repository has been created or pushed yet.

Each submission needs the repository URL, its milestone tag/commit link, two screenshots, a 30–60 second demo, and a short change summary. Follow [the recording checklist](docs/demo-checklist.md).

## Be ready to explain

- `value={searchQuery}` and `onChangeText={setSearchQuery}` make the input controlled.
- `find` returns the one selected category; `filter` returns all matching products.
- `[id].tsx` is one screen whose content comes from the route parameter.
- `renderItem` receives an item; `keyExtractor` returns its stable ID; `numColumns={2}` makes the product grid.
- `category?.name ?? 'Category'` gives the header a safe fallback.
- FlatList renders a scrolling list efficiently; a ScrollView renders its children together.
- ADD uses an alert because cart state and checkout are outside this assignment.
