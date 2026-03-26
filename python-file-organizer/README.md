# 📁 Python File Organizer

A simple and efficient Python program that automatically organizes files in a selected folder into different categories such as Images, Documents, Videos, Audio, and Others.

---

## 🚀 Features

* 📂 Scans all files in a given directory
* 🗂️ Automatically creates folders based on file types
* 🔄 Moves files into their respective folders
* ⚡ Fast and lightweight
* 🧠 Built using Python loops, conditions, and file handling

---

## 🛠️ Technologies Used

* Python 3
* os module
* shutil module

---

## 📦 File Categories

The program sorts files into the following categories:

| Category     | File Types               |
| ------------ | ------------------------ |
| 📸 Images    | .jpg, .jpeg, .png, .gif  |
| 📄 Documents | .pdf, .docx, .txt        |
| 🎥 Videos    | .mp4, .mkv, .avi         |
| 🎵 Audio     | .mp3, .wav               |
| 📦 Others    | All remaining file types |

---

## 📥 Installation

1. Clone the repository:

```bash
git clone https://github.com/your-username/file-organizer.git
```

2. Navigate into the project folder:

```bash
cd file-organizer
```

3. Make sure Python is installed:

```bash
python --version
```

---

## ▶️ Usage

1. Run the Python script:

```bash
python organizer.py
```

2. Enter the folder path when prompted:

```
Enter the folder path: C:\Users\YourName\Downloads
```

3. The program will automatically:

* Scan all files
* Create folders (if not already present)
* Move files into appropriate folders

---

## 📂 Example

### Before Organizing:

```
Downloads/
  image1.jpg
  document1.pdf
  video1.mp4
  song.mp3
```

### After Organizing:

```
Downloads/
  Images/
    image1.jpg
  Documents/
    document1.pdf
  Videos/
    video1.mp4
  Audio/
    song.mp3
```

---

## ⚠️ Notes

* Ensure the folder path is correct before running
* Files with the same name may be overwritten
* Works on Windows, macOS, and Linux

---

## 💡 Future Enhancements

* Add GUI using Tkinter
* Handle duplicate file names safely
* Add logging system
* Allow user-defined categories
* Add drag-and-drop folder selection

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a new branch
3. Make your changes
4. Submit a pull request

---

## 👩‍💻 Author

* Your Name

---

## 📜 License

This project is licensed under the MIT License.

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub!
