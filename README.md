# Photo Sharing

The final project combines Lab 1 and Lab 2 with registration, login, comments and photo uploads.

| Part | Features |
| --- | --- |
| Lab 1 | Browse the user list, open profiles and view photos. Select a comment author's name to visit their profile. |
| Lab 2 | [fetchModel](photo-sharing-v1/src/lib/fetchModelData.js) loads data from the [user routes](photo-sharing-server/routes/UserRouter.js) and [photo routes](photo-sharing-server/routes/PhotoRouter.js). Express and Mongoose handle requests and database queries. |
| Final | Register with a password, log in, post comments, upload photos and log out. |

## Run in GitHub Codespaces

Select **Code → Codespaces** on GitHub. In a new Codespace, wait for setup to install dependencies and load sample data into the local MongoDB container.

Open two terminals in the repository root. Start the server in the first terminal.

```sh
npm --prefix photo-sharing-server start
```

Start the React app in the second terminal.

```sh
HOST=0.0.0.0 npm --prefix photo-sharing-v1 start
```

Open port **3000** from the **Ports** tab in a separate browser tab.

## Run locally

1. Install Node.js and start MongoDB. The default database is `photo-sharing`. To use Atlas, create `photo-sharing-server/.env` from `.env.example` and set `DB_URL` to the connection string for your database.
2. In `photo-sharing-server`, run `npm ci`. For a new, empty database, run `npm run load` once to add sample data. Then run `npm start`.
3. In `photo-sharing-v1`, run `npm ci` and `npm start`. Visit [Photo Sharing](http://localhost:3000).

**Warning** — `npm run load` deletes existing users, photos, comments and schema information in the selected database before loading sample data.

## Sample accounts

After loading the sample data, log in as `ian`, `ellen`, `peregrin`, `rey`, `april` or `john`. The sample password is `password`.
