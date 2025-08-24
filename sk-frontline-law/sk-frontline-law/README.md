# Saskatchewan Frontline Law App

This is a React + Capacitor mobile application designed for frontline law enforcement officers in Saskatchewan.  
It provides quick reference to statutes, offences, penalties, and procedures.

## Features
- **Lite version**: Select top 5 Acts for quick access.
- **Full version**: Browse all included statutes.
- **Charge wording, penalties, and tables** for offences.
- **Criminal Code reference** for arrest, procedure, hybrid offences, etc.
- **Expandable dataset**: TSA, EPA, GLCA, Trespass, Forestry, Wildlife, OHV, Snowmobile, Gaming & Liquor, etc.
- **Android-ready**: Build outputs as APK via GitHub Actions.

## Installation (Demo)
1. Clone repo or upload ZIP to your GitHub.
2. Enable GitHub Actions.
3. Run workflow → download the APK artifact.
4. Install APK on Android 14+ (may need to allow installs from unknown sources).

## Development
```bash
npm install
npm run build
npx cap sync android
```

