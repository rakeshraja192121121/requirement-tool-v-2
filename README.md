## NEXUS

This is a [Next.js](https://nextjs.org) project bootstrapped for [`Turbify`](https://turbify.com).

Maintainers:
[Ganesh Kaparapu](Ganesh.Kaparapu@infinite.com)
[Lohit Ventekar](Lohit.Ventekar@infinite.com)
[Pavan Padaki](Pavan.Padaki@infinite.com)
[Vikrant Singh](Vikrant.Singh@infinite.com)

## Getting Started

### Tech Stack used
- **NextJS + TypeScript** for type-safe, composable UI components 
- **Tailwind CSS** for utility-first styling 
- **Vite** for fast build and development experience 
- **Framer Motion** : For animations 
- **Lucide React** : For Icons pack 
- **Jest** for robust unit testing 

### Clone repo
1. Clone the Nexus Boilerplate repository
```bash
git clone https://git.corp.luminate.com/platform/njs-boiler.git
```
This creates a local copy of the repository.

2. Remove the Git history:
```
cd <njs-boiler>
rm -rf .git
```
This removes the .git directory, which contains the repository's history and configuration.

3. Initialize a new Git repository:

```
git init
```
This initializes a new empty Git repository in the current directory.

4. Stage and commit the files:

```
git add .
git commit -m "Initial commit"
```
This stages all the files in the directory and creates the first commit in the new repository.

5. Create a new remote repository: On your GitLab platform, create a new empty repository.

6. Add the new remote and push:
```
git remote add origin <new_repo_url>
git branch -M main
git push -u origin main
```
This adds the new remote repository as the origin and pushes the local main branch to it. 

## Install NPM Dependencies:
```
npm install --registry=https://artifactory-east.luminate.com/artifactory/api/npm/luminate-npm-virtual
```

## Run the development server:

You need to update "hosts" file with below entry

`Windows location: C:\Windows\System32\drivers\etc\hosts`

`Ubuntu location: /etc/hosts`

```bash
127.0.0.1 dev.turbify.com
```
Run below command in terminal

```bash
npm run dev
```
Open [http://dev.turbify.com:3000](http://dev.turbify.com:3000) with your browser to see the result.

## Pages

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Routing

NextJS uses file based routing, NJS boilerplate uses AppRouter for effective routing with SSR capabilities

You can use the NextJS Routing for easy reference for handling your [App Routing](https://nextjs.org/docs/app/getting-started/project-structure#routing-files)

## Linking & Navigating
1. **`<Link>` Component**: 
- Its a built-in component that extends the HTML <a> tag to provide prefetching and client-side navigation between routes. 
- It is the primary and recommended way to navigate between routes in Next.js. 
- You can use it by importing it from next/link, and passing a href prop to the component
2. **useRouter() Hook**:
- The `useRouter` hook allows you to programmatically change routes from [Client Components.](https://nextjs.org/docs/14/app/building-your-application/rendering/client-components)
3. Redirect Function
- For [Server Components](https://nextjs.org/docs/14/app/building-your-application/rendering/server-components), use the `redirect` function instead.

## Google Analytics

Configured in the Environment Files, please update the GA Tag detail as required

## Embargo Check

Using already defined API to check if the request is from Embargoed Countries

## GDPR Check

Using already defined API to check if the request is from GDPR Countries and handle consent updates

## LCK - Luminate Cookie

LCK has been pre-configured to provide User state detail

## Turbify UI Elements

Custom Turbify UI Elements have been integrated with the boileplate app

## 🛠️ Steps to Use

1. Using multiple libraries such as
TextInput,TextArea,Button user can directly import them from the turbify-ui-elements:
```bash
import { Header, SnackBarWrapper,Button,TextInput,toast,TextArea,ThemeSwitch,Radio,Each,Select } from 'turbify-ui-elements';
```
2. The boilerplate uses the next-themes library to manage theme switching (e.g., dark mode / light mode):

```bash
import { useTheme } from 'next-themes';

// Example usage:
const { theme, setTheme } = useTheme();

```
3. More Info can be found on turbify-ui-elements [Readme.md](https://git.corp.luminate.com/platform/turbify-ui-elements/-/blob/development/README.md?ref_type=heads)

## Testing

This project is configured with [Jest](https://jestjs.io/) and configured for unit and integration testing.

```
npm run test
```
To test the Jest coverage

```
npm run coverage
```

## CI/CD Pipeline - GitLab

Integrated GitLab CI/CD Pipeline with build and artifactory upload with docker, but below values need to be configured on the GitLab Project-> CI/CD -> Variables

ARTIFACTORY_REGISTRY    -       your-domain.jfrog.io or your-domain.jfrog.io/docker
ARTIFACTORY_REPO        -       nextjs-docker (your Docker repo name)
ARTIFACTORY_USERNAME    -       your JFrog username
ARTIFACTORY_PASSWORD    -       your JFrog API key or password