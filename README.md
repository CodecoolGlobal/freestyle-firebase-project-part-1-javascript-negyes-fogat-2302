<a id="readme-top"></a>

<div align="center">
  <img src="kaland%20j%C3%A1t%C3%A9k/public/sections/raven-shrine.png" alt="The Raven Shrine" width="420">
  <h1>Halállabirintus</h1>
  <p>A Hungarian-language browser gamebook with a visual story editor.</p>
  <a href="#getting-started"><strong>Run the game</strong></a> ·
  <a href="#usage">How to play</a> ·
  <a href="https://github.com/CodecoolGlobal/freestyle-firebase-project-part-1-javascript-negyes-fogat-2302/issues/new">Report a bug or suggest a feature</a>
</div>

<details>
  <summary>Table of Contents</summary>
  <ol>
    <li><a href="#about-the-project">About the Project</a>
      <ul><li><a href="#built-with">Built With</a></li></ul>
    </li>
    <li><a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
        <li><a href="#using-your-own-firebase-project">Using Your Own Firebase Project</a></li>
      </ul>
    </li>
    <li><a href="#usage">Usage</a></li>
    <li><a href="#roadmap">Roadmap</a></li>
    <li><a href="#contributing">Contributing</a></li>
    <li><a href="#license">License</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><a href="#acknowledgments">Acknowledgments</a></li>
  </ol>
</details>

## About the Project

At the first gate, you can search the ruins, try a rusty key, or force your way through and lose three stamina points. Your inventory and stats determine which paths you can take. Along the way, you fight enemies, solve puzzles, and collect items.

The [sample adventure](data.json) contains 15 sections, four enemies, and three puzzles. Administrators can edit the adventure as a graph, with each section represented by a node and each choice by a connection.

### Built With

- [React](https://react.dev/) and [React Router](https://reactrouter.com/) for the game interface and navigation
- [React Flow](https://reactflow.dev/) for the visual editor
- [Firebase Authentication](https://firebase.google.com/docs/auth) and [Realtime Database](https://firebase.google.com/docs/database) for accounts, story data, and saved games
- [Vite](https://vite.dev/) and [ESLint](https://eslint.org/) for development and builds

<p align="right"><a href="#readme-top">Back to top</a></p>

## Getting Started

### Prerequisites

- Git and [Node.js](https://nodejs.org/) with npm. Node.js 24 was used to verify the build.
- Internet access and a configured Firebase project. The app fetches the story before displaying any route, including the login page.

### Installation

1. Clone the repository and install dependencies in the app directory.

   ```sh
   git clone https://github.com/CodecoolGlobal/freestyle-firebase-project-part-1-javascript-negyes-fogat-2302.git
   cd freestyle-firebase-project-part-1-javascript-negyes-fogat-2302
   cd "kaland játék"
   npm ci
   ```

2. The checked-in configuration connects to the team's Firebase project, even when running locally. If you don't have access or want to experiment with story changes, [configure your own project](#using-your-own-firebase-project) first.

3. Start the development server and open the local URL printed by Vite.

   ```sh
   npm run dev
   ```

### Using Your Own Firebase Project

1. In the [Firebase console](https://console.firebase.google.com/), register a web app, enable Email/Password sign-in, and create a Realtime Database.
2. Replace `firebaseConfig` in [firebase.js](kaland%20j%C3%A1t%C3%A9k/src/firebase/firebase.js) with your web app configuration.
3. In [App.jsx](kaland%20j%C3%A1t%C3%A9k/src/App.jsx), set `MAIN_URL` to your database URL **with a trailing slash**. Set `GAME_ID` to a key such as `demo`.
4. Import the contents of [data.json](data.json) at `/data/demo` if you chose `demo`. The app requests `/data/<GAME_ID>.json`. A missing entry can leave it on **Loading game...**.
5. Publish the [database rules](database.rules.json) in your project's Realtime Database **Rules** tab. Anyone can read stories under `/data`, and only accounts with the `admin` custom claim set to `true` can edit them. Each signed-in player can read and write only their own save at `/saves/<uid>`.

<p align="right"><a href="#readme-top">Back to top</a></p>

## Usage

### Play an adventure

1. Open `/` and sign in or register with an email address and password. Visit `/home` for the Hungarian introduction.
2. Choose **Új kaland** (New adventure). With the sample story, select **Átkutatod a romokat** (Search the ruins) to reach the Raven Shrine.
3. Check your stats and inventory before choosing a path. Complete any active fight or puzzle to advance.
4. If your database supports saves, select **Save Game** and wait for **Game saved!**. Choose **Mentett kaland folytatása** (Continue saved adventure) from the main menu to resume.

### Edit the story

Sign in with an administrator account and choose **Szerkesztő** (Editor) or open `/editor`. Select a section to edit its content or a connection to change the requirements for a choice. **Save Changes** writes to the configured Firebase story, so other players can see your edits when they reload.

### Development commands

Run these commands from `kaland játék/`.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Check the source with ESLint |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |

<p align="right"><a href="#readme-top">Back to top</a></p>

## Roadmap

- [x] Branching story with combat, puzzles, and inventory checks
- [x] Visual editor for administrators
- [x] Align save and load requests with per-player database rules
- [ ] Show a clear error when the configured story is missing


## License

This repository does not include a license file. Contact the maintainers before reusing the code or artwork.

## Acknowledgments

- Ian Livingstone's *Deathtrap Dungeon* (*Halállabirintus*) inspired the project.

<p align="right"><a href="#readme-top">Back to top</a></p>
