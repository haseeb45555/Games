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
cd Games
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the script
```bash
node index.js
```

The script will create **100 random commits** spread across the last year and push them to your repository.

---

## ⚙️ Configuration

You can change the number of commits by editing the last line in `index.js`:

```js
makeCommits(100);   // change 100 to any number you want
```

---

## 📦 Dependencies

| Package       | Purpose                            |
|---------------|------------------------------------|
| `moment`      | Date and time handling             |
| `simple-git`  | Git operations (add, commit, push) |
| `random`      | Generating random day positions    |
| `jsonfile`    | Writing commit data to JSON        |

---

## ⚠️ Important Notes

- Use this only on a personal/test repository.
- Do not use it on important or professional projects.
- GitHub may notice unusual commit patterns.

---

## 📄 License

This project is licensed under the **MIT License**.

---

Made with 💚 for fun and learning.
