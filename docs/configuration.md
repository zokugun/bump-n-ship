# Configuration

`bump-n-ship` reads configuration from the project root. It uses the first
matching file in this order:

1. `.bumpnshiprc.yml`
2. `.bumpnshiprc.yaml`
3. `.bumpnshiprc.json`
4. `.bumpnshiprc`

The `.yml` and `.yaml` files use YAML; `.json` uses JSON. The extensionless
file is parsed as JSON first, then YAML. Configuration must have an object at
the root.

## Example

```yaml
bump:
  preRelease: 'beta.{index:1}'

publish:
  remote: origin
  sign: false
  dirty: false
  all: false
  verify: true
  tag:
    name: 'v{version}'
    message: 'Release {version}'
  commit:
    header: 'chore: release {version}'
  pullRequest:
    base: main
    branch: 'release/{tag}'
    draft: false
    title: 'chore: release {tag}'
    body: '{oldVersion} → {version}'
  whenComplete:
    open: https://example.com/releases/{version}
    delay: 5   # in seconds

interactive:
  version: pause
  commit: pause
  tag: confirm
  push: confirm
```

## `bump`

| Option       | Type   | Default          | Description                                                  |
| ------------ | ------ | ---------------- | ------------------------------------------------------------ |
| `preRelease` | string | `beta.{index:1}` | Template used to create or increment prerelease identifiers. |

For example, the default template produces `beta.1`, then `beta.2` on a
subsequent compatible prerelease bump. See [Template Variables](./templates.md)
for supported placeholders.

## `publish`

| Option         | Type    | Default  | Description                                                                |
| -------------- | ------- | -------- | -------------------------------------------------------------------------- |
| `remote`       | string  | `origin` | Git remote used for publishing and pull request configuration.             |
| `sign`         | boolean | `false`  | GPG-sign the release commit and tag.                                       |
| `dirty`        | boolean | `false`  | Allow release commands to proceed with uncommitted changes.                |
| `all`          | boolean | `false`  | Include all changes in the release commit, rather than only version files. |
| `verify`       | boolean | `true`   | Run Git hooks when creating the release commit.                            |
| `commit`       | object  |          | Commit message templates; see below.                                       |
| `tag`          | object  |          | Tag name and annotation templates; see below.                              |
| `pullRequest`  | object  |          | Configure release pull requests; see below.                                |
| `whenComplete` | object  |          | Configure the completion URL and opening delay; see below.                 |

Command-line options for corresponding settings take precedence over
configuration values.

### `publish.commit`

| Option   | Type   | Default     | Description                              |
| -------- | ------ | ----------- | ---------------------------------------- |
| `header` | string | `{version}` | Commit message header template.          |
| `body`   | string |             | Optional commit message body template.   |
| `footer` | string |             | Optional commit message footer template. |

### `publish.tag`

| Option    | Type   | Default     | Description                     |
| --------- | ------ | ----------- | ------------------------------- |
| `name`    | string | `{version}` | Tag name template.              |
| `message` | string | `{version}` | Annotated tag message template. |

### `publish.pullRequest`

Defining this object enables pull request releases by default. Use `release
--pr` to request one explicitly when it is not configured. A pull request
configuration and a tag configuration cannot both be selected for the same
release.

| Option   | Type    | Default                    | Description                         |
| -------- | ------- | -------------------------- | ----------------------------------- |
| `base`   | string  | Detected default branch    | Base branch for the pull request.   |
| `branch` | string  | `release/{tag}`            | Release branch name template.       |
| `draft`  | boolean | `false`                    | Create the pull request as a draft. |
| `title`  | string  | `chore: release {tag}`     | Pull request title template.        |
| `body`   | string  | `{oldVersion} → {version}` | Pull request body template.         |

### `publish.whenComplete`

| Option  | Type    | Default | Description                                                                |
| ------- | ------- | ------- | -------------------------------------------------------------------------- |
| `open`  | string  |         | URL template to open after a successful publishing operation.              |
| `delay` | integer | `0`     | Number of seconds to wait before opening the URL. Must be zero or greater. |

`delay` has no effect unless `open` is configured.

## `interactive`

Each option accepts `confirm` or `pause`. With `confirm`, the command asks for
confirmation before the action. With `pause`, it waits for Enter before
continuing.

| Option    | Description                                                  |
| --------- | ------------------------------------------------------------ |
| `version` | Confirm or pause before writing the bumped version to files. |
| `commit`  | Confirm or pause before creating the release commit.         |
| `tag`     | Confirm or pause before creating the Git tag.                |
| `push`    | Confirm or pause before pushing changes.                     |

Interactive settings cannot be used in CI. Options not specified here retain
the command's normal behavior.
