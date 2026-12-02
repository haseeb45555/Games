# 🌿 Games – GitHub Contribution Graph Generator

A simple Node.js script that creates backdated commits so your GitHub contribution graph looks active and green.

---

## ✨ What does this do?

This script automatically generates commits for random days in the past year.  
It helps you fill empty spots on your GitHub contribution graph.

---

## 🚀 How to use

### 1. Clone the repository
```bash
git clone https://github.com/haseeb45555/Games.git
cd Games2. Install dependenciesBashnpm install3. Run the scriptBashnode index.jsThe script will create 100 random commits spread across the last year and push them to your repository.⚙️ ConfigurationYou can change the number of commits by editing the last line in index.js:JavaScriptmakeCommits(100);   // change 100 to any number you want📦 Dependencies
























PackagePurposemomentDate and time handlingsimple-gitGit operations (add, commit, push)randomGenerating random day positionsjsonfileWriting commit data to JSON⚠️ Important Notes
Use this only on a personal/test repository.
Do not use it on important or professional projects.
GitHub may notice unusual commit patterns.
📄 LicenseThis project is licensed under the MIT License.Made with 💚 for fun and learning.
