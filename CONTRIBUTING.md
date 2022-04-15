# Welcome to the naturAlly Github contributing guide <!-- omit in toc -->

Thank you for investing your time in contributing to this project! 

In this guide you will get an overview of the contribution workflow from opening an issue, creating a PR, reviewing, and merging the PR.

Use the table of contents icon <img src="./assets/images/table-of-contents.png" width="25" height="25" /> on the top left corner of this document to get to a specific section of this guide quickly.

## New contributor guide

To get an overview of the project, read the [README](README.md). Here are some resources to help you get started with contributing to this project:

- [Set up Git](https://docs.github.com/en/get-started/quickstart/set-up-git)
- [GitHub flow](https://docs.github.com/en/get-started/quickstart/github-flow)
- [Collaborating with pull requests](https://docs.github.com/en/github/collaborating-with-pull-requests)


## Getting started

### Requirements

Make sure you sign your commits as this is a requirement for the repository. See https://docs.github.com/en/enterprise-server@3.1/authentication/managing-commit-signature-verification/signing-commits to set this up.

### Issues

#### Create a new issue

If you spot a problem with the docs or the code, search if an issue already exists and if a related issue doesn't exist, you can open a new issue using a relevant issue form in the 'Issues' tab. 

#### Solve an issue

Scan through our existing issues to find one that interests you. You can narrow down the search using `labels` as filters. As a general rule, we don’t assign issues to anyone. If you find an issue to work on, you are welcome to open a PR with a fix.

### Make Changes

#### Make changes in the UI

Click **Make a contribution** at the bottom of any docs page to make small changes such as a typo, sentence fix, or a broken link. This takes you to the `.md` file where you can make your changes and [create a pull request](#pull-request) for a review. 

#### Make changes locally

1. Clone the repository

2. Create a working branch using the following naming convention `type/ticketname-some-description` 

for example `feature/APP-26-github-workflow` for a feature or `bugfix/APP-27-fix-github-workflow`

3. Start with your changes

4. Commit your changes using the following naming convention for your commit message `ticketname: description of change` 

for example `APP-26: Added github workflow.`

4. Open a Pull Request (PR) using the same naming convention as the commit message naming convention mentioned in 4.
Do not forget to link PR to an issue if you are solving one.

5. Do not forget to self-review to speed up the review process:zap:.

6. Ensure the PR has at least 2 approvals, has passed all the checks and all discussion threads have been addressed and closed.
As you update your PR and apply changes, mark each conversation as resolved.

7. Merge the PR using the 'Squash and merge' option to squash your commits into a single commit and keep the git history clean (make sure this commit message accurately describes the changes that this PR contains)

### Your PR is merged!

Congratulations :tada::tada: The naturAlly team thanks you :sparkles:. 
