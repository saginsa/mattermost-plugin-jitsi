# About this fork

This fork adds two features to the official plugin. Ready-to-install builds are on the [Releases](../../releases) page; see [README.ru.md](README.ru.md) for a Russian version.

* **Ring when someone else starts a meeting.** A ringtone in direct and group messages and in channels up to a member limit (repeats every 3 s until you open the meeting link — **Join Meeting**, the meeting ID, a middle click or the right-click menu — or the ring duration passes, 60 s by default; opening the conversation does not stop it, and each user's ring is separate: Join Meeting stops it in all your apps, not for others; while it rings, a notice over any screen tells who calls and offers **Join**, **Go to meeting** and a mute button, and the post has a mute button next to Join Meeting — muting stops the ring in all your apps without joining) and a short chime in larger channels. Silent for your own meetings, in Do Not Disturb / Out of Office status and in muted channels. The sound is synthesized with WebAudio, no audio files. Desktop and web apps only: mobile apps do not run plugin webapp code.
  * Admins: **System Console → Plugins → Jitsi → Ring when a meeting starts** (on by default), **Ring duration (seconds)** (5–600, default 60), **Ring in channels with at most this many members** (default 50, 0 for no limit) plus two lists of usernames: **Users who never hear the ring** (e.g. video conference room accounts that receive meeting links in advance) and **Accounts whose meetings never ring** (e.g. a bot that posts meeting links in advance).
  * Users: **Settings → Jitsi → Ring when someone starts a meeting** (Mattermost 9.11+) or `/jitsi settings ring true|false` — both change the same setting.

  While a meeting rings, a notice floats over any channel:

  ![Ring notice over another channel](docs/images/ring-notice.png)

  The meeting post gets a mute button next to Join Meeting; after muting it shows how to turn the ring off for good:

  ![Mute button in the meeting post](docs/images/ring-post-mute.png)
  ![Meeting post after muting](docs/images/ring-post-muted.png)

* **Clean meeting links.** Since 2.1.0 the link in the meeting post includes `userInfo.displayName` with the viewer's username. A link copied from the post and shared makes everyone join under the copier's name. The name is now added only when you click the link.

Both changes are proposed upstream as separate pull requests. Releases are built from public sources by [GitHub Actions](.github/workflows/fork-release.yml) and versioned as `<upstream version>+ring.<n>`. The plugin id stays `jitsi`, so a release replaces the official plugin and keeps its settings; to go back, upload the official release.

# Disclaimer

**This repository is community supported and not maintained by Mattermost. Mattermost disclaims liability for integrations, including Third Party Integrations and Mattermost Integrations. Integrations may be modified or discontinued at any time.**

# Mattermost Jitsi Plugin (Beta)

[![Build Status](https://img.shields.io/circleci/project/github/mattermost/mattermost-plugin-jitsi/master)](https://circleci.com/gh/mattermost/mattermost-plugin-jitsi)
[![Code Coverage](https://img.shields.io/codecov/c/github/mattermost/mattermost-plugin-jitsi/master)](https://codecov.io/gh/mattermost/mattermost-plugin-jitsi)
[![Release](https://img.shields.io/github/v/release/mattermost/mattermost-plugin-jitsi)](https://github.com/mattermost/mattermost-plugin-jitsi/releases/latest)
[![HW](https://img.shields.io/github/issues/mattermost/mattermost-plugin-jitsi/Up%20For%20Grabs?color=dark%20green&label=Help%20Wanted)](https://github.com/mattermost/mattermost-plugin-jitsi/issues?q=is%3Aissue+is%3Aopen+sort%3Aupdated-desc+label%3A%22Up+For+Grabs%22+label%3A%22Help+Wanted%22)

**Maintainer:** [@mickmister](https://github.com/mickmister)
**Originally developed by:** [Sean Sackowitz](https://github.com/seansackowitz).

Start and join voice calls, video calls and use screen sharing with your team members with a Jitsi plugin for Mattermost.

Clicking a video icon in a Mattermost channel posts a message that invites team members to join a Jitsi meetings call.

![image](https://user-images.githubusercontent.com/13119842/86600303-e145a600-bf6d-11ea-8562-775869064af0.png)

## Features

- Use a `/jitsi` command to start a new meeting. Optionally append a desired meeting topic after the command.
- Embed Jitsi meetings as a floating window inside Mattermost for a seamless experience.
- Click a video icon in channel header to start a new Jitsi meeting in the channel. Not yet supported on mobile.
- Use a `/jitsi settings` command to configure user preferences, including
    - whether Jitsi meetings appear as a floating window inside Mattermost or in a separate window
    - how meeting names are generated

The plugin has been tested on Chrome, Firefox and the Mattermost Desktop Apps.

## Installation

1. In GitHub, go to the [Releases](https://github.com/mattermost/mattermost-plugin-jitsi/releases) directory to download the plugin file.
2. In Mattermost, go to **System Console > Plugins > Plugin Management**.
3. Select **Choose File** to upload the plugin file.

## Configuration

Go to **System Console > Plugins > Jitsi** and set the following values:

1. **Enable Plugin**: **true**.
2. **Jitsi Server URL**: The URL for your Jitsi server. If you set the Jitsi Server URL to ``https://meet.jit.si``, it uses the public server provided by Jitsi.
3. **Embed Jitsi video inside Mattermost**: When **true**, Jitsi video is embedded as a floating window inside Mattermost. This feature is experimental.
4. (Optional) If your Jitsi server uses JSON Web Tokens (JWT) for authentication, set:

  - **Use JWT Authentication for Jitsi**: **true**.
  - **App ID** and **App Secret** used for JWT authentication.
  - **Meeting Link Expiry Time** in minutes. Defaults to 30 minutes.

5. **Jitsi Meeting Names**: Select how Jitsi meeting names are generated by default. The user can optionally override this setting for themselves via `/jitsi settings`.

  - Defaults to using random English words in title case, but you can also use a UUID as the meeting link, or the team and channel name where the Jitsi meeting is created. You can also allow the user to choose the meeting name each time by default.

You're all set! To test it, go to any Mattermost channel and click the video icon in the channel header to start a new Jitsi meeting.

## Localization

Mattermost Jitsi Plugin supports localization in multiple languages:
- English
- French
- German
- Spanish
- Hungarian

The plugin automatically displays languages based on the following:
- For system messages, the locale set in **System Console > General > Localization > Default Server Language** is used.
- For user messages, such as help text and error messages, the locale set set in **Account Settings > Display > Language** is used.

## Manual builds

You can use Docker to compile the binaries yourself. Run `./docker-make` shell script which builds a Docker image with necessary build dependencies and runs `make all` afterwards.

You can also use make targets like `dist` (`./docker-make dist`) from the [Makefile](./Makefile).

## Development

This plugin contains both a server and web app portion. Read our documentation about the [Developer Workflow](https://developers.mattermost.com/integrate/plugins/developer-workflow/) and [Developer Setup](https://developers.mattermost.com/integrate/plugins/developer-setup/) for more information about developing and extending plugins.

### Releasing new versions

The version of a plugin is determined at compile time, automatically populating a `version` field in the [plugin manifest](plugin.json):
* If the current commit matches a tag, the version will match after stripping any leading `v`, e.g. `1.3.1`.
* Otherwise, the version will combine the nearest tag with `git rev-parse --short HEAD`, e.g. `1.3.1+d06e53e1`.
* If there is no version tag, an empty version will be combined with the short hash, e.g. `0.0.0+76081421`.

To disable this behaviour, manually populate and maintain the `version` field.

### Server

Inside the `/server` directory, you will find the Go files that make up the server-side of the plugin. Within there, build the plugin like you would any other Go application.

### Web App

Inside the `/webapp` directory, you will find the JS and React files that make up the client-side of the plugin. Within there, modify files and components as necessary. Test your syntax by running `npm run build`.

## Contributing

We welcome contributions for bug reports, issues, feature requests, feature implementations, and pull requests. Feel free to [file a new issue](https://github.com/mattermost/mattermost-plugin-jitsi/issues/new/choose) or join the [Plugin: Jitsi channel](https://community.mattermost.com/core/channels/plugin-jitsi) on the Mattermost community server.

For a complete guide on contributing to the plugin, see the [Contribution Guidelines](CONTRIBUTING.md).
