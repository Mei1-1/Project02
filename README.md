# Daniel — Creative Portfolio (Project 2)

## Theme

A green accented creative portfolio.

## Features

- Shared Responsive Navigation/Footer: Bootstrap 6 navbar with a mobile drawer menu, active page indicator, dark mode toggle, saved items counter badge, and a custom Flexbox footer.

- Dark Mode Toggle: Switches `data-bs-theme` on `<html>` between `light` and `dark` and updates button label and `aria-pressed`.

- Dynamic Project Cards: 8 portfolio items stored in `js/data.js` and rendered onto `index.html` by `js/main.js`.

- Category Filter & Live Search: Filter buttons (`All`, `Apps`, `Web`, `Visual`) and a live search on the displayed cards and live result count.

- Saved Items Counter: Save buttons toggle saved state on cards, and update the navbar.

- Project Details Dialog: Clicking `Details` on any card opens a Bootstrap 6 `<dialog>` displaying that project's details.

- Details Page: Uses Bootstrap 6 `md:col-8` / `md:col-4` layout, a `Read more / Show less` toggle, a Bootstrap 6 FAQ accordion, and a custom CSS Grid stats block.

- Contact Form with Validation: Includes required field validation with Bootstrap 6, a live character counter on the message field, and a confirmation message.

## Image Credits

- `assets/green.jpg`: Placeholder image downloaded from (https://www.publicdomainpictures.net/en/view-image.php?image=125806&picture=green-gradient-background).

## AI Tools Statement

I used a Gemini 4 to generate placeholder titles for each card in data.js and a few
other headers/titles throughout the project.
